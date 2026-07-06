import { useState, useEffect } from "react";
import { useRouter } from "next/router";

const zones = [
  {
    id: 1,
    name: "Main Zone",
    nameUz: "Umumiy zona",
    computers: 60,
    description: "General access area with standard computers",
    color: "from-blue-500 to-cyan-500",
    icon: "🖥️"
  },
  {
    id: 2,
    name: "VIP Zone",
    nameUz: "VIP zona",
    computers: 40,
    description: "Premium area with high-performance computers",
    color: "from-purple-500 to-pink-500",
    icon: "⭐"
  },
  {
    id: 3,
    name: "Duo Kabinka",
    nameUz: "Juft kabinka",
    computers: 10,
    cabins: 5,
    description: "Private cabins for 2 people each",
    color: "from-green-500 to-emerald-500",
    icon: "👥"
  },
  {
    id: 4,
    name: "Solo Kabinka",
    nameUz: "Yakkalik kabinka",
    computers: 10,
    cabins: 10,
    description: "Individual private cabins",
    color: "from-orange-500 to-amber-500",
    icon: "👤"
  },
  {
    id: 5,
    name: "Premium",
    nameUz: "Premium",
    computers: 10,
    cabins: 2,
    description: "Luxury cabins with 5 computers each",
    color: "from-red-500 to-rose-500",
    icon: "💎"
  }
];


export default function Home() {
  const router = useRouter();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const totalComputers = zones.reduce((sum, zone) => sum + zone.computers, 0);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 relative">

      {/* Header */}
      <header className={`relative z-10 transition-all duration-300 ${
        scrolled 
          ? 'bg-slate-900/95 backdrop-blur-xl border-b border-slate-700 shadow-lg' 
          : 'bg-slate-900/80'
      } sticky top-0`}>
        <div className="max-w-7xl mx-auto px-4 py-5">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-slate-700 rounded-xl flex items-center justify-center border border-slate-600">
                <span className="text-2xl">🏢</span>
              </div>
              <div>
                <h1 className="text-2xl font-bold text-white">
                  Kompyuter Markazi
                </h1>
                <p className="text-slate-400 text-sm">24/7 Ishlaydi • 130 Kompyuter</p>
              </div>
            </div>
            <nav className="hidden md:flex items-center gap-2">
              <button
                onClick={() => router.push('/')}
                className="px-5 py-2.5 rounded-lg text-slate-300 font-medium transition-all duration-200 hover:bg-slate-700 hover:text-white"
              >
                Bosh Sahifa
              </button>
              <button
                onClick={() => router.push('/about')}
                className="px-5 py-2.5 rounded-lg text-slate-300 font-medium transition-all duration-200 hover:bg-slate-700 hover:text-white"
              >
                Biz Haqimizda
              </button>
              <button
                onClick={() => router.push('/drinks')}
                className="px-5 py-2.5 rounded-lg text-slate-300 font-medium transition-all duration-200 hover:bg-slate-700 hover:text-white"
              >
                Ichimliklar
              </button>
              <button
                onClick={() => router.push('/booking')}
                className="px-5 py-2.5 rounded-lg bg-blue-600 text-white font-medium transition-all duration-200 hover:bg-blue-700"
              >
                Bron Qilish
              </button>
              <button
                onClick={() => router.push('/admin')}
                className="px-5 py-2.5 rounded-lg bg-slate-700 text-slate-300 font-medium transition-all duration-200 hover:bg-slate-600 hover:text-white border border-slate-600"
              >
                Admin
              </button>
            </nav>
            {/* Mobile menu button */}
            <button className="md:hidden w-10 h-10 bg-slate-700 rounded-lg flex items-center justify-center text-slate-300">
              ☰
            </button>
          </div>
        </div>
      </header>

      <main className="relative z-10">
        {/* Hero Section */}
        <section className="min-h-screen flex items-center justify-center px-4 py-20">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
              Professional
              <span className="text-blue-400">
                {' '}Kompyuter{' '}
              </span>
              Markazi
            </h1>
            <p className="text-xl text-slate-400 mb-12 max-w-3xl mx-auto leading-relaxed">
              24/7 ishlaydigan, 130 ta kompyuterli zamonaviy kompyuter markazi. 
              Yuqori tezlikdagi internet, quvvatli kompyuterlar va qulay muhit sizni kutmoqda.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={() => router.push('/booking')}
                className="bg-blue-600 hover:bg-blue-700 text-white px-10 py-4 rounded-xl font-semibold text-lg transition-all duration-200 flex items-center justify-center gap-2"
              >
                Bron Qilish
                <span>→</span>
              </button>
              <button
                onClick={() => router.push('/about')}
                className="bg-slate-700 hover:bg-slate-600 text-white px-10 py-4 rounded-xl font-semibold text-lg transition-all duration-200 border border-slate-600 flex items-center justify-center gap-2"
              >
                Batafsil
                <span>↓</span>
              </button>
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="py-16 px-4">
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              {[
                { value: "130", label: "Kompyuter", icon: "🖥️" },
                { value: "24/7", label: "Ish Vaqti", icon: "⏰" },
                { value: "5", label: "Zona", icon: "🏢" },
                { value: "1000", label: "Mbps", icon: "⚡" }
              ].map((stat, index) => (
                <div
                  key={index}
                  className="bg-slate-800 rounded-xl p-6 border border-slate-700 text-center hover:bg-slate-750 transition-all duration-200"
                >
                  <div className="text-4xl mb-3">{stat.icon}</div>
                  <div className="text-4xl font-bold text-white mb-2">{stat.value}</div>
                  <div className="text-slate-400 font-medium">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Zones Section */}
        <section className="py-16 px-4">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold text-white mb-4">
                Zonalar va Kategoriyalar
              </h2>
              <p className="text-lg text-slate-400 max-w-2xl mx-auto">
                O'zingizga mos zonani tanlang va zamonaviy kompyuterlarda ishlashni boshlang
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {zones.map((zone) => (
                <div
                  key={zone.id}
                  onClick={() => router.push('/booking')}
                  className={`bg-slate-800 p-6 rounded-xl cursor-pointer hover:bg-slate-750 transition-all duration-200 border border-slate-700`}
                >
                  <div className="text-5xl mb-4">{zone.icon}</div>
                  <h3 className="text-2xl font-bold text-white mb-2">{zone.name}</h3>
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
                  <p className="text-slate-400 text-sm mb-4">{zone.description}</p>
                  <button className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg transition-all duration-200 font-semibold">
                    Bron Qilish →
                  </button>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 px-4">
          <div className="max-w-4xl mx-auto">
            <div className="bg-slate-800 rounded-xl p-12 border border-slate-700 text-center">
              <h2 className="text-4xl font-bold text-white mb-4">
                Bugun Bron Qiling!
              </h2>
              <p className="text-xl text-slate-400 mb-8">
                Eng yaxshi zonani tanlang va zamonaviy kompyuterlarda ishlashni boshlang
              </p>
              <button
                onClick={() => router.push('/booking')}
                className="bg-blue-600 hover:bg-blue-700 text-white px-12 py-4 rounded-xl font-semibold text-lg transition-all duration-200 inline-flex items-center gap-2"
              >
                Bron Qilish
                <span>→</span>
              </button>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="relative z-10 bg-slate-900 border-t border-slate-800 py-8">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 bg-slate-700 rounded-lg flex items-center justify-center">
                <span className="text-xl">🏢</span>
              </div>
              <div>
                <p className="text-white font-semibold">Kompyuter Markazi</p>
                <p className="text-slate-400 text-sm">24/7 Xizmat</p>
              </div>
            </div>
            <div className="flex gap-4">
              <button onClick={() => router.push('/about')} className="text-slate-400 hover:text-white transition-colors">Biz Haqimizda</button>
              <button onClick={() => router.push('/drinks')} className="text-slate-400 hover:text-white transition-colors">Ichimliklar</button>
              <button onClick={() => router.push('/booking')} className="text-slate-400 hover:text-white transition-colors">Bron Qilish</button>
              <button onClick={() => router.push('/admin')} className="text-slate-400 hover:text-white transition-colors">Admin</button>
            </div>
            <p className="text-slate-500 text-sm">© 2024 Barcha huquqlar himoyalangan</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
