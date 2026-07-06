import { useRouter } from "next/router";

export default function About() {
  const router = useRouter();

  const features = [
    {
      icon: "⚡",
      title: "Yuqori Tezlik",
      description: "1000 Mbps internet tezligi bilan ishlang",
      color: "from-yellow-500 to-orange-500"
    },
    {
      icon: "🎮",
      title: "Gaming PC",
      description: "RTX 4090 grafik kartali bilan gaming",
      color: "from-red-500 to-pink-500"
    },
    {
      icon: "☕",
      title: "Bepul Qahva",
      description: "Cheksiz qahva va choy",
      color: "from-amber-500 to-yellow-500"
    },
    {
      icon: "🔒",
      title: "Xavfsizlik",
      description: "24/7 video nazorat va xavfsizlik",
      color: "from-blue-500 to-cyan-500"
    },
    {
      icon: "❄️",
      title: "Konditsioner",
      description: "Har bir zonada konditsioner",
      color: "from-cyan-500 to-blue-500"
    },
    {
      icon: "🎧",
      title: "Quloqchin",
      description: "Shovqin izolyatsiyali quloqchinlar",
      color: "from-purple-500 to-violet-500"
    }
  ];

  const pricing = [
    {
      name: "Asosiy",
      price: "5000",
      period: "soat/soat",
      features: [
        "Standart PC",
        "Internet",
        "Konditsioner",
        "Asosiy zona"
      ],
      color: "from-blue-500 to-cyan-500",
      popular: false
    },
    {
      name: "VIP",
      price: "10000",
      period: "soat/soat",
      features: [
        "Gaming PC",
        "Yuqori tezlik",
        "Qulab o'rindiqlar",
        "VIP zona"
      ],
      color: "from-purple-500 to-pink-500",
      popular: true
    },
    {
      name: "Premium",
      price: "20000",
      period: "soat/soat",
      features: [
        "RTX 4090 PC",
        "Shaxsiy kabinka",
        "Bepul qahva",
        "Premium zona"
      ],
      color: "from-amber-500 to-orange-500",
      popular: false
    }
  ];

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
                <span className="text-2xl">ℹ️</span>
              </div>
              <div>
                <h1 className="text-2xl font-bold text-white">Biz Haqimizda</h1>
                <p className="text-slate-400 text-sm font-medium">Xizmatlar va Narxlar</p>
              </div>
            </div>
            <div className="w-24"></div>
          </div>
        </div>
      </header>

      <main className="relative z-10 max-w-7xl mx-auto px-4 py-12">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <h2 className="text-5xl md:text-6xl font-bold text-white mb-6">
            Zamonaviy Kompyuter Markazi
          </h2>
          <p className="text-xl text-slate-400 max-w-3xl mx-auto leading-relaxed">
            24/7 ishlaydigan, 130 ta kompyuterli zamonaviy kompyuter markazi. 
            Yuqori tezlikdagi internet, quvvatli kompyuterlar va qulay muhit sizni kutmoqda.
          </p>
        </div>

        {/* Features */}
        <div className="mb-20">
          <h3 className="text-3xl font-bold text-white text-center mb-12">
            Xususiyatlar
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, index) => (
              <div
                key={index}
                className="bg-slate-800 rounded-xl p-6 border border-slate-700 hover:bg-slate-750 transition-all duration-200"
              >
                <div className="w-14 h-14 bg-slate-700 rounded-xl flex items-center justify-center mb-6">
                  <span className="text-3xl">{feature.icon}</span>
                </div>
                <h4 className="text-xl font-bold text-white mb-3">{feature.title}</h4>
                <p className="text-slate-400 leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Pricing */}
        <div className="mb-20">
          <h3 className="text-3xl font-bold text-white text-center mb-12">
            Narxlar
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {pricing.map((plan, index) => (
              <div
                key={index}
                className={`relative bg-slate-800 rounded-xl p-8 border transition-all duration-200 hover:bg-slate-750 ${
                  plan.popular
                    ? 'border-blue-500'
                    : 'border-slate-700'
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 bg-blue-600 text-white px-4 py-1 rounded-full text-sm font-bold">
                    OMMABOP
                  </div>
                )}
                <div className="w-16 h-16 bg-slate-700 rounded-xl flex items-center justify-center mb-6 mx-auto">
                  <span className="text-4xl">💎</span>
                </div>
                <h4 className="text-2xl font-bold text-white text-center mb-2">{plan.name}</h4>
                <div className="text-center mb-6">
                  <span className="text-4xl font-bold text-white">{plan.price}</span>
                  <span className="text-slate-400 ml-2">{plan.period}</span>
                </div>
                <ul className="space-y-4 mb-8">
                  {plan.features.map((feature, i) => (
                    <li key={i} className="flex items-center gap-3 text-slate-300">
                      <span className="w-5 h-5 bg-green-600/20 rounded-full flex items-center justify-center">
                        <span className="text-green-400 text-sm">✓</span>
                      </span>
                      {feature}
                    </li>
                  ))}
                </ul>
                <button
                  onClick={() => router.push('/booking')}
                  className={`w-full py-3 rounded-xl font-bold text-lg transition-all duration-200 ${
                    plan.popular
                      ? 'bg-blue-600 hover:bg-blue-700 text-white'
                      : 'bg-slate-700 hover:bg-slate-600 text-white border border-slate-600'
                  }`}
                >
                  Tanlash
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-20">
          {[
            { value: "130", label: "Kompyuter" },
            { value: "24/7", label: "Ish Vaqti" },
            { value: "5", label: "Zona" },
            { value: "1000", label: "Mbps" }
          ].map((stat, index) => (
            <div
              key={index}
              className="bg-slate-800 rounded-xl p-8 border border-slate-700 text-center hover:bg-slate-750 transition-all duration-200"
            >
              <div className="text-4xl font-bold text-white mb-2">{stat.value}</div>
              <div className="text-slate-400 font-medium">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="bg-slate-800 rounded-xl p-12 border border-slate-700 text-center">
          <h3 className="text-4xl font-bold text-white mb-4">
            Bugun Bron Qiling!
          </h3>
          <p className="text-xl text-slate-400 mb-8">
            Eng yaxshi zonani tanlang va zamonaviy kompyuterlarda ishlashni boshlang
          </p>
          <button
            onClick={() => router.push('/booking')}
            className="bg-blue-600 hover:bg-blue-700 text-white px-12 py-4 rounded-xl font-bold text-xl transition-all duration-200"
          >
            Bron Qilish →
          </button>
        </div>
      </main>
    </div>
  );
}
