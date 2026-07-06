import { useState, useEffect } from "react";
import { useRouter } from "next/router";

export default function Admin() {
  const router = useRouter();
  const [bookings, setBookings] = useState([]);
  const [filter, setFilter] = useState("all");

  useEffect(() => {
    // Load bookings from localStorage
    const storedBookings = JSON.parse(localStorage.getItem('bookings') || '[]');
    setBookings(storedBookings);
  }, []);

  const handleStatusChange = (bookingId, newStatus) => {
    const updatedBookings = bookings.map(booking =>
      booking.id === bookingId ? { ...booking, status: newStatus } : booking
    );
    setBookings(updatedBookings);
    localStorage.setItem('bookings', JSON.stringify(updatedBookings));
  };

  const handleDelete = (bookingId) => {
    if (confirm("Bu bronni o'chirmoqchimisiz?")) {
      const updatedBookings = bookings.filter(booking => booking.id !== bookingId);
      setBookings(updatedBookings);
      localStorage.setItem('bookings', JSON.stringify(updatedBookings));
    }
  };

  const filteredBookings = filter === "all" 
    ? bookings 
    : bookings.filter(booking => booking.status === filter);

  const getStatusColor = (status) => {
    switch (status) {
      case 'pending': return 'bg-yellow-500/20 text-yellow-400 border-yellow-500/50';
      case 'confirmed': return 'bg-green-500/20 text-green-400 border-green-500/50';
      case 'cancelled': return 'bg-red-500/20 text-red-400 border-red-500/50';
      default: return 'bg-slate-500/20 text-slate-400 border-slate-500/50';
    }
  };

  const getStatusText = (status) => {
    switch (status) {
      case 'pending': return 'Kutilmoqda';
      case 'confirmed': return 'Tasdiqlangan';
      case 'cancelled': return 'Bekor qilingan';
      default: return status;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 relative">
      {/* Header */}
      <header className="bg-slate-900/95 backdrop-blur-xl border-b border-slate-700 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <button
                onClick={() => router.push('/')}
                className="bg-slate-700 hover:bg-slate-600 text-white px-4 py-2 rounded-lg transition-all duration-200 flex items-center gap-2 border border-slate-600"
              >
                ← Orqaga
              </button>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-slate-700 rounded-xl flex items-center justify-center border border-slate-600">
                  <span className="text-2xl">🔐</span>
                </div>
                <div>
                  <h1 className="text-2xl font-bold text-white flex items-center gap-2">
                    Admin Panel
                  </h1>
                  <p className="text-slate-400 text-sm font-medium">Bronlarni boshqarish</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-8 relative z-10">
        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-slate-800 rounded-xl p-6 border border-slate-700 hover:bg-slate-750 transition-all duration-200">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 bg-slate-700 rounded-xl flex items-center justify-center">
                <span className="text-3xl">📊</span>
              </div>
              <div>
                <p className="text-slate-400 text-sm font-medium">Jami Bronlar</p>
                <p className="text-3xl font-bold text-white">{bookings.length}</p>
              </div>
            </div>
          </div>
          <div className="bg-slate-800 rounded-xl p-6 border border-slate-700 hover:bg-slate-750 transition-all duration-200">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 bg-slate-700 rounded-xl flex items-center justify-center">
                <span className="text-3xl">⏳</span>
              </div>
              <div>
                <p className="text-slate-400 text-sm font-medium">Kutilmoqda</p>
                <p className="text-3xl font-bold text-white">
                  {bookings.filter(b => b.status === 'pending').length}
                </p>
              </div>
            </div>
          </div>
          <div className="bg-slate-800 rounded-xl p-6 border border-slate-700 hover:bg-slate-750 transition-all duration-200">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 bg-slate-700 rounded-xl flex items-center justify-center">
                <span className="text-3xl">✅</span>
              </div>
              <div>
                <p className="text-slate-400 text-sm font-medium">Tasdiqlangan</p>
                <p className="text-3xl font-bold text-white">
                  {bookings.filter(b => b.status === 'confirmed').length}
                </p>
              </div>
            </div>
          </div>
          <div className="bg-slate-800 rounded-xl p-6 border border-slate-700 hover:bg-slate-750 transition-all duration-200">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 bg-slate-700 rounded-xl flex items-center justify-center">
                <span className="text-3xl">❌</span>
              </div>
              <div>
                <p className="text-slate-400 text-sm font-medium">Bekor qilingan</p>
                <p className="text-3xl font-bold text-white">
                  {bookings.filter(b => b.status === 'cancelled').length}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Filter */}
        <div className="mb-6">
          <div className="flex gap-3 flex-wrap">
            <button
              onClick={() => setFilter('all')}
              className={`px-6 py-2 rounded-lg transition-all duration-200 font-medium ${
                filter === 'all' 
                  ? 'bg-blue-600 text-white' 
                  : 'bg-slate-700 text-slate-300 hover:bg-slate-600'
              }`}
            >
              Barchasi
            </button>
            <button
              onClick={() => setFilter('pending')}
              className={`px-6 py-2 rounded-lg transition-all duration-200 font-medium ${
                filter === 'pending' 
                  ? 'bg-blue-600 text-white' 
                  : 'bg-slate-700 text-slate-300 hover:bg-slate-600'
              }`}
            >
              Kutilmoqda
            </button>
            <button
              onClick={() => setFilter('confirmed')}
              className={`px-6 py-2 rounded-lg transition-all duration-200 font-medium ${
                filter === 'confirmed' 
                  ? 'bg-blue-600 text-white' 
                  : 'bg-slate-700 text-slate-300 hover:bg-slate-600'
              }`}
            >
              Tasdiqlangan
            </button>
            <button
              onClick={() => setFilter('cancelled')}
              className={`px-6 py-2 rounded-lg transition-all duration-200 font-medium ${
                filter === 'cancelled' 
                  ? 'bg-blue-600 text-white' 
                  : 'bg-slate-700 text-slate-300 hover:bg-slate-600'
              }`}
            >
              Bekor qilingan
            </button>
          </div>
        </div>

        {/* Bookings List */}
        <div className="bg-slate-800 rounded-xl border border-slate-700 overflow-hidden">
          {filteredBookings.length === 0 ? (
            <div className="p-12 text-center">
              <p className="text-slate-400 text-lg">Bronlar yo'q</p>
            </div>
          ) : (
            <div className="divide-y divide-slate-700">
              {filteredBookings.map((booking) => (
                <div key={booking.id} className="p-6 hover:bg-slate-750 transition-colors">
                  <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-3">
                        <h3 className="text-lg font-semibold text-white">{booking.name}</h3>
                        <span className={`px-4 py-1.5 rounded-full text-xs font-medium border ${getStatusColor(booking.status)}`}>
                          {getStatusText(booking.status)}
                        </span>
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3 text-sm">
                        <div className="flex items-center gap-2 bg-slate-700 p-2 rounded-lg">
                          <span className="text-slate-400">📞</span>
                          <span className="text-slate-200">{booking.phone}</span>
                        </div>
                        <div className="flex items-center gap-2 bg-slate-700 p-2 rounded-lg">
                          <span className="text-slate-400">🏢</span>
                          <span className="text-slate-200">{booking.zone}</span>
                        </div>
                        <div className="flex items-center gap-2 bg-slate-700 p-2 rounded-lg">
                          <span className="text-slate-400">📅</span>
                          <span className="text-slate-200">{booking.date}</span>
                        </div>
                        <div className="flex items-center gap-2 bg-slate-700 p-2 rounded-lg">
                          <span className="text-slate-400">⏰</span>
                          <span className="text-slate-200">{booking.time} ({booking.duration} soat)</span>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 flex-wrap">
                      {booking.status === 'pending' && (
                        <>
                          <button
                            onClick={() => handleStatusChange(booking.id, 'confirmed')}
                            className="px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg transition-all duration-200 font-medium"
                          >
                            Tasdiqlash
                          </button>
                          <button
                            onClick={() => handleStatusChange(booking.id, 'cancelled')}
                            className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg transition-all duration-200 font-medium"
                          >
                            Bekor qilish
                          </button>
                        </>
                      )}
                      {booking.status === 'confirmed' && (
                        <button
                          onClick={() => handleStatusChange(booking.id, 'cancelled')}
                          className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg transition-all duration-200 font-medium"
                        >
                          Bekor qilish
                        </button>
                      )}
                      {booking.status === 'cancelled' && (
                        <button
                          onClick={() => handleStatusChange(booking.id, 'confirmed')}
                          className="px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg transition-all duration-200 font-medium"
                        >
                          Qayta tasdiqlash
                        </button>
                      )}
                      <button
                        onClick={() => handleDelete(booking.id)}
                        className="px-4 py-2 bg-slate-700 hover:bg-slate-600 text-white rounded-lg transition-all duration-200 border border-slate-600"
                      >
                        🗑️
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
