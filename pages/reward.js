import { useRouter } from "next/router";
import { useState, useEffect } from "react";

const gifts = [
  {
    id: 1,
    name: "Bepul Qahva",
    nameUz: "Bepul Qahva",
    description: "1 katta qahva",
    icon: "☕",
    color: "from-amber-500 to-amber-700"
  },
  {
    id: 2,
    name: "Bepul Choy",
    nameUz: "Bepul Choy",
    description: "Cheksiz choy",
    icon: "🍵",
    color: "from-green-500 to-green-700"
  },
  {
    id: 3,
    name: "Snack Pack",
    nameUz: "Snack Pack",
    description: "Chips va pechenye",
    icon: "🍪",
    color: "from-orange-500 to-orange-700"
  },
  {
    id: 4,
    name: "Headphones",
    nameUz: "Quloqchin",
    description: "1 soatlik bepul quloqchin",
    icon: "🎧",
    color: "from-purple-500 to-purple-700"
  },
  {
    id: 5,
    name: "Discount",
    nameUz: "Chegirma",
    description: "20% chegirma keyingi bron uchun",
    icon: "🎁",
    color: "from-pink-500 to-pink-700"
  }
];

export default function Reward() {
  const router = useRouter();
  const [showConfetti, setShowConfetti] = useState(true);
  const [selectedGift, setSelectedGift] = useState(null);
  const [claimed, setClaimed] = useState(false);

  useEffect(() => {
    // Check if user has 3+ hour booking
    const bookings = JSON.parse(localStorage.getItem('bookings') || '[]');
    const hasLongBooking = bookings.some(b => parseInt(b.duration) >= 3);
    
    if (!hasLongBooking) {
      router.push('/');
    }
  }, [router]);

  const handleClaim = (gift) => {
    setSelectedGift(gift);
    setClaimed(true);
    setShowConfetti(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 relative">
      {/* Confetti Animation */}
      {showConfetti && (
        <div className="fixed inset-0 pointer-events-none z-50">
          {[...Array(50)].map((_, i) => (
            <div
              key={i}
              className="absolute animate-confetti"
              style={{
                left: `${Math.random() * 100}%`,
                top: `-20px`,
                animationDelay: `${Math.random() * 2}s`,
                animationDuration: `${3 + Math.random() * 2}s`,
                backgroundColor: ['#3B82F6', '#10B981', '#F59E0B', '#EF4444', '#8B5CF6'][Math.floor(Math.random() * 5)],
                width: `${6 + Math.random() * 6}px`,
                height: `${6 + Math.random() * 6}px`,
                borderRadius: Math.random() > 0.5 ? '50%' : '0'
              }}
            />
          ))}
        </div>
      )}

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
                <span className="text-2xl">🎁</span>
              </div>
              <div>
                <h1 className="text-2xl font-bold text-white">Sovga!</h1>
                <p className="text-slate-400 text-sm font-medium">Tabriklaymiz!</p>
              </div>
            </div>
            <div className="w-24"></div>
          </div>
        </div>
      </header>

      <main className="relative z-10 max-w-7xl mx-auto px-4 py-12">
        {!claimed ? (
          <>
            {/* Celebration Message */}
            <div className="text-center mb-16">
              <div className="text-6xl mb-8">🎉</div>
              <h2 className="text-4xl font-bold text-white mb-6">
                Siz Sovga Qozondingiz!
              </h2>
              <p className="text-xl text-slate-400 max-w-3xl mx-auto leading-relaxed mb-4">
                3+ soat bron qilganingiz uchun sizga maxsus sovga!
              </p>
              <p className="text-lg text-blue-400 font-bold">
                Quyidagi sovg'alardan birini tanlang:
              </p>
            </div>

            {/* Gifts Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-5xl mx-auto">
              {gifts.map((gift) => (
                <div
                  key={gift.id}
                  onClick={() => handleClaim(gift)}
                  className={`bg-slate-800 p-8 rounded-xl cursor-pointer hover:bg-slate-750 transition-all duration-200 border border-slate-700`}
                >
                  <div className="text-6xl mb-6">
                    {gift.icon}
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-2">{gift.name}</h3>
                  <p className="text-slate-400 text-sm mb-4">{gift.nameUz}</p>
                  <p className="text-slate-300 text-lg mb-6">{gift.description}</p>
                  <button className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg transition-all duration-200 font-semibold">
                    Tanlash →
                  </button>
                </div>
              ))}
            </div>
          </>
        ) : (
          /* Success Message */
          <div className="max-w-2xl mx-auto">
            <div className="bg-slate-800 rounded-xl p-12 border border-slate-700 text-center">
              <div className="text-7xl mb-8">🎊</div>
              <h2 className="text-4xl font-bold text-white mb-6">
                Sovga Tanlandi!
              </h2>
              <div className="mb-8 p-8 bg-slate-700 rounded-lg">
                <div className="text-6xl mb-4">{selectedGift?.icon}</div>
                <h3 className="text-2xl font-bold text-white mb-2">{selectedGift?.name}</h3>
                <p className="text-slate-400 text-xl">{selectedGift?.description}</p>
              </div>
              <p className="text-slate-400 text-lg mb-8">
                Sovg'angiz admin tomonidan tasdiqlanadi. Bron vaqtida sovg'angizni oling!
              </p>
              <div className="flex gap-4 justify-center">
                <button
                  onClick={() => router.push('/')}
                  className="bg-blue-600 hover:bg-blue-700 text-white px-12 py-3 rounded-lg transition-all duration-200 font-semibold"
                >
                  Bosh Sahifa
                </button>
                <button
                  onClick={() => router.push('/booking')}
                  className="bg-slate-700 hover:bg-slate-600 text-white px-12 py-3 rounded-lg transition-all duration-200 font-semibold border border-slate-600"
                >
                  Yana Bron
                </button>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
