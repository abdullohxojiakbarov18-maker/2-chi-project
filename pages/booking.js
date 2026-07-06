import { useState } from "react";
import { useRouter } from "next/router";

const zones = [
  {
    id: 1,
    name: "Main Zone",
    nameUz: "Umumiy zona",
    computers: 60,
    description: "General access area with standard computers",
    color: "from-blue-500 to-cyan-500",
    icon: "🖥️",
    price: "5000 soat/soat"
  },
  {
    id: 2,
    name: "VIP Zone",
    nameUz: "VIP zona",
    computers: 40,
    description: "Premium area with high-performance computers",
    color: "from-purple-500 to-pink-500",
    icon: "⭐",
    price: "10000 soat/soat"
  },
  {
    id: 3,
    name: "Duo Kabinka",
    nameUz: "Juft kabinka",
    computers: 10,
    cabins: 5,
    description: "Private cabins for 2 people each",
    color: "from-green-500 to-emerald-500",
    icon: "👥",
    price: "15000 soat/soat"
  },
  {
    id: 4,
    name: "Solo Kabinka",
    nameUz: "Yakkalik kabinka",
    computers: 10,
    cabins: 10,
    description: "Individual private cabins",
    color: "from-orange-500 to-amber-500",
    icon: "👤",
    price: "12000 soat/soat"
  },
  {
    id: 5,
    name: "Premium",
    nameUz: "Premium",
    computers: 10,
    cabins: 2,
    description: "Luxury cabins with 5 computers each",
    color: "from-red-500 to-rose-500",
    icon: "💎",
    price: "20000 soat/soat"
  }
];

export default function Booking() {
  const router = useRouter();
  const [selectedZone, setSelectedZone] = useState(null);
  const [step, setStep] = useState(1);
  const [bookingForm, setBookingForm] = useState({
    name: "",
    phone: "",
    zone: "",
    date: "",
    time: "",
    duration: "",
    specialRequests: ""
  });

  const handleZoneSelect = (zone) => {
    setSelectedZone(zone);
    setBookingForm({ ...bookingForm, zone: zone.name });
    setStep(2);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    const existingBookings = JSON.parse(localStorage.getItem('bookings') || '[]');
    const newBooking = {
      id: Date.now(),
      ...bookingForm,
      status: 'pending',
      createdAt: new Date().toISOString()
    };
    
    existingBookings.push(newBooking);
    localStorage.setItem('bookings', JSON.stringify(existingBookings));
    
    // Check if booking is 3+ hours for reward
    if (parseInt(bookingForm.duration) >= 3) {
      router.push('/reward');
    } else {
      setStep(4);
    }
  };

  const resetForm = () => {
    setBookingForm({
      name: "",
      phone: "",
      zone: "",
      date: "",
      time: "",
      duration: "",
      specialRequests: ""
    });
    setSelectedZone(null);
    setStep(1);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 relative">
      {/* Header */}
      <header className="relative z-10 bg-slate-900/95 backdrop-blur-xl border-b border-slate-700 sticky top-0">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <button
              onClick={() => router.push('/')}
              className="flex items-center gap-2 text-slate-400 hover:text-white transition-colors group"
            >
              <div className="w-10 h-10 bg-slate-700 rounded-lg flex items-center justify-center group-hover:bg-slate-600 transition-colors">
                <span>←</span>
              </div>
              <span className="font-medium">Orqaga</span>
            </button>
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-slate-700 rounded-xl flex items-center justify-center border border-slate-600">
                <span className="text-2xl">🎯</span>
              </div>
              <div>
                <h1 className="text-2xl font-bold text-white">Bron Qilish</h1>
                <p className="text-slate-400 text-sm font-medium">Zonani tanlang</p>
              </div>
            </div>
            <div className="w-24"></div>
          </div>
        </div>
      </header>

      <main className="relative z-10 max-w-7xl mx-auto px-4 py-12">
        {/* Progress Steps */}
        <div className="flex items-center justify-center mb-8">
          <div className="flex items-center gap-4">
            {[1, 2, 3].map((s) => (
              <div key={s} className="flex items-center">
                <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center font-bold transition-all duration-300 ${
                    step >= s
                      ? 'bg-blue-600 text-white'
                      : 'bg-slate-700 text-slate-400'
                  }`}
                >
                  {step > s ? '✓' : s}
                </div>
                {s < 3 && (
                  <div
                    className={`w-12 h-1 mx-2 rounded-full transition-all duration-300 ${
                      step > s ? 'bg-blue-600' : 'bg-slate-700'
                    }`}
                  />
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Step 1: Zone Selection */}
        {step === 1 && (
          <div>
            <h2 className="text-3xl font-bold text-white text-center mb-2">
              Zonani Tanlang
            </h2>
            <p className="text-slate-400 text-center mb-8">
              Qaysi zonada ishlashni xohlaysiz?
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {zones.map((zone) => (
                <div
                  key={zone.id}
                  onClick={() => handleZoneSelect(zone)}
                  className={`bg-slate-800 p-6 rounded-xl cursor-pointer hover:bg-slate-750 transition-all duration-200 border border-slate-700`}
                >
                  <div className="text-5xl mb-4">
                    {zone.icon}
                  </div>
                  <h3 className="text-xl font-bold text-white mb-2">{zone.name}</h3>
                  <p className="text-slate-400 text-sm mb-4">{zone.nameUz}</p>
                  
                  <div className="bg-slate-700 rounded-lg p-4 mb-4">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-slate-300 font-medium">Kompyuterlar:</span>
                      <span className="text-white font-bold">{zone.computers} ta</span>
                    </div>
                    {zone.cabins && (
                      <div className="flex items-center justify-between">
                        <span className="text-slate-300 font-medium">Kabinkalar:</span>
                        <span className="text-white font-bold">{zone.cabins} ta</span>
                      </div>
                    )}
                  </div>
                  
                  <div className="bg-slate-700 rounded-lg p-3 mb-4">
                    <p className="text-white font-bold">{zone.price}</p>
                  </div>
                  
                  <div className="text-slate-400 text-sm">
                    {zone.description}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Step 2: Booking Form */}
        {step === 2 && selectedZone && (
          <div className="max-w-2xl mx-auto">
            <button
              onClick={() => setStep(1)}
              className="flex items-center gap-2 text-slate-400 hover:text-white transition-colors mb-6"
            >
              <span>←</span> Boshqa zona tanlash
            </button>

            <div className="bg-slate-800 rounded-xl p-8 border border-slate-700">
              <div className="flex items-center gap-4 mb-8 p-4 bg-slate-700 rounded-lg">
                <div className="text-4xl">{selectedZone.icon}</div>
                <div>
                  <h3 className="text-xl font-bold text-white">{selectedZone.name}</h3>
                  <p className="text-slate-400">{selectedZone.nameUz}</p>
                  <p className="text-slate-300 text-sm mt-1">{selectedZone.price}</p>
                </div>
              </div>

              <form onSubmit={(e) => { e.preventDefault(); setStep(3); }} className="space-y-6">
                <div>
                  <label className="block text-slate-300 text-sm font-medium mb-2">
                    Ismingiz
                  </label>
                  <input
                    type="text"
                    required
                    value={bookingForm.name}
                    onChange={(e) => setBookingForm({ ...bookingForm, name: e.target.value })}
                    className="w-full bg-slate-700 border border-slate-600 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all placeholder-slate-400"
                    placeholder="Ismingizni kiriting"
                  />
                </div>

                <div>
                  <label className="block text-slate-300 text-sm font-medium mb-2">
                    Telefon raqam
                  </label>
                  <input
                    type="tel"
                    required
                    value={bookingForm.phone}
                    onChange={(e) => setBookingForm({ ...bookingForm, phone: e.target.value })}
                    className="w-full bg-slate-700 border border-slate-600 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all placeholder-slate-400"
                    placeholder="+998 90 123 45 67"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-slate-300 text-sm font-medium mb-2">
                      Sana
                    </label>
                    <input
                      type="date"
                      required
                      value={bookingForm.date}
                      onChange={(e) => setBookingForm({ ...bookingForm, date: e.target.value })}
                      className="w-full bg-slate-700 border border-slate-600 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all"
                    />
                  </div>
                  <div>
                    <label className="block text-slate-300 text-sm font-medium mb-2">
                      Vaqt
                    </label>
                    <input
                      type="time"
                      required
                      value={bookingForm.time}
                      onChange={(e) => setBookingForm({ ...bookingForm, time: e.target.value })}
                      className="w-full bg-slate-700 border border-slate-600 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-slate-300 text-sm font-medium mb-2">
                    Davomiylik
                  </label>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                    {[1, 2, 3, 4, 5, 6].map((hours) => (
                      <button
                        key={hours}
                        type="button"
                        onClick={() => setBookingForm({ ...bookingForm, duration: hours.toString() })}
                        className={`p-3 rounded-lg border transition-all font-medium ${
                          bookingForm.duration === hours.toString()
                            ? 'bg-blue-600 border-blue-600 text-white'
                            : 'bg-slate-700 border-slate-600 text-slate-300 hover:border-blue-500'
                        }`}
                      >
                        {hours} soat
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-slate-300 text-sm font-medium mb-2">
                    Qo'shimcha so'rovlar (ixtiyoriy)
                  </label>
                  <textarea
                    value={bookingForm.specialRequests}
                    onChange={(e) => setBookingForm({ ...bookingForm, specialRequests: e.target.value })}
                    className="w-full bg-slate-700 border border-slate-600 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all placeholder-slate-400 resize-none"
                    rows="3"
                    placeholder="Qo'shimcha ma'lumotlar..."
                  />
                </div>

                <button
                  type="submit"
                  disabled={!bookingForm.duration}
                  className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-slate-600 disabled:cursor-not-allowed text-white py-3 rounded-lg transition-all duration-200 font-semibold"
                >
                  Davom etish →
                </button>
              </form>
            </div>
          </div>
        )}

        {/* Step 3: Confirmation */}
        {step === 3 && (
          <div className="max-w-2xl mx-auto">
            <button
              onClick={() => setStep(2)}
              className="flex items-center gap-2 text-slate-400 hover:text-white transition-colors mb-6"
            >
              <span>←</span> Orqaga
            </button>

            <div className="bg-slate-800 rounded-xl p-8 border border-slate-700">
              <h2 className="text-3xl font-bold text-white text-center mb-8">
                Tasdiqlash
              </h2>

              <div className="space-y-4 mb-8">
                <div className="flex items-center justify-between p-4 bg-slate-700 rounded-lg">
                  <span className="text-slate-300 font-medium">Zona:</span>
                  <span className="text-white font-bold">{bookingForm.zone}</span>
                </div>
                <div className="flex items-center justify-between p-4 bg-slate-700 rounded-lg">
                  <span className="text-slate-300 font-medium">Ism:</span>
                  <span className="text-white font-bold">{bookingForm.name}</span>
                </div>
                <div className="flex items-center justify-between p-4 bg-slate-700 rounded-lg">
                  <span className="text-slate-300 font-medium">Telefon:</span>
                  <span className="text-white font-bold">{bookingForm.phone}</span>
                </div>
                <div className="flex items-center justify-between p-4 bg-slate-700 rounded-lg">
                  <span className="text-slate-300 font-medium">Sana:</span>
                  <span className="text-white font-bold">{bookingForm.date}</span>
                </div>
                <div className="flex items-center justify-between p-4 bg-slate-700 rounded-lg">
                  <span className="text-slate-300 font-medium">Vaqt:</span>
                  <span className="text-white font-bold">{bookingForm.time}</span>
                </div>
                <div className="flex items-center justify-between p-4 bg-slate-700 rounded-lg">
                  <span className="text-slate-300 font-medium">Davomiylik:</span>
                  <span className="text-white font-bold">{bookingForm.duration} soat</span>
                </div>
                {bookingForm.specialRequests && (
                  <div className="p-4 bg-slate-700 rounded-lg">
                    <span className="text-slate-300 font-medium block mb-2">Qo'shimcha so'rovlar:</span>
                    <span className="text-white">{bookingForm.specialRequests}</span>
                  </div>
                )}
              </div>

              <div className="flex gap-4">
                <button
                  onClick={() => setStep(2)}
                  className="flex-1 bg-slate-700 hover:bg-slate-600 text-white py-3 rounded-lg transition-all duration-200 font-semibold border border-slate-600"
                >
                  Tahrirlash
                </button>
                <button
                  onClick={handleSubmit}
                  className="flex-1 bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg transition-all duration-200 font-semibold"
                >
                  Tasdiqlash ✓
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Step 4: Success */}
        {step === 4 && (
          <div className="max-w-2xl mx-auto">
            <div className="bg-slate-800 rounded-xl p-12 border border-slate-700 text-center">
              <div className="text-6xl mb-6">✓</div>
              <h2 className="text-3xl font-bold text-white mb-4">
                Bron Qabul Qilindi!
              </h2>
              <p className="text-slate-400 text-lg mb-8">
                Tez orada siz bilan bog'lanamiz. Bron raqamingiz: #{Date.now()}
              </p>
              <div className="flex gap-4 justify-center">
                <button
                  onClick={resetForm}
                  className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg transition-all duration-200 font-semibold"
                >
                  Yangi Bron
                </button>
                <button
                  onClick={() => router.push('/')}
                  className="bg-slate-700 hover:bg-slate-600 text-white px-8 py-3 rounded-lg transition-all duration-200 font-semibold border border-slate-600"
                >
                  Bosh Sahifa
                </button>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
