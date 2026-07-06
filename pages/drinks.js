import { useRouter } from "next/router";
import { useState } from "react";

const drinks = [
  {
    id: 1,
    name: "Qahva",
    nameUz: "Qahva",
    description: "Fresk qahva",
    price: "5000",
    icon: "☕",
    color: "from-amber-600 to-amber-800",
    category: "Issiq"
  },
  {
    id: 2,
    name: "Choy",
    nameUz: "Choy",
    description: "Yashil choy",
    price: "3000",
    icon: "🍵",
    color: "from-green-600 to-green-800",
    category: "Issiq"
  },
  {
    id: 3,
    name: "Coca-Cola",
    nameUz: "Coca-Cola",
    description: "Gazli ichimlik",
    price: "6000",
    icon: "🥤",
    color: "from-red-600 to-red-800",
    category: "Sovuq"
  },
  {
    id: 4,
    name: "Pepsi",
    nameUz: "Pepsi",
    description: "Gazli ichimlik",
    price: "6000",
    icon: "🥤",
    color: "from-blue-600 to-blue-800",
    category: "Sovuq"
  },
  {
    id: 5,
    name: "Fanta",
    nameUz: "Fanta",
    description: "Apelsinli gazli ichimlik",
    price: "6000",
    icon: "🍊",
    color: "from-orange-600 to-orange-800",
    category: "Sovuq"
  },
  {
    id: 6,
    name: "Sprite",
    nameUz: "Sprite",
    description: "Limonli gazli ichimlik",
    price: "6000",
    icon: "🍋",
    color: "from-lime-600 to-lime-800",
    category: "Sovuq"
  },
  {
    id: 7,
    name: "Suv",
    nameUz: "Suv",
    description: "Mineral suv",
    price: "2000",
    icon: "💧",
    color: "from-cyan-600 to-cyan-800",
    category: "Sovuq"
  },
  {
    id: 8,
    name: "Sok",
    nameUz: "Sok",
    description: "Tabiiy sok",
    price: "8000",
    icon: "🧃",
    color: "from-purple-600 to-purple-800",
    category: "Sovuq"
  },
  {
    id: 9,
    name: "Energy Drink",
    nameUz: "Energy Drink",
    description: "Energiya ichimligi",
    price: "12000",
    icon: "⚡",
    color: "from-yellow-600 to-yellow-800",
    category: "Sovuq"
  },
  {
    id: 10,
    name: "Mocha",
    nameUz: "Mocha",
    description: "Shokoladli qahva",
    price: "8000",
    icon: "🍫",
    color: "from-stone-600 to-stone-800",
    category: "Issiq"
  },
  {
    id: 11,
    name: "Latte",
    nameUz: "Latte",
    description: "Sutli qahva",
    price: "7000",
    icon: "🥛",
    color: "from-pink-600 to-pink-800",
    category: "Issiq"
  },
  {
    id: 12,
    name: "Espresso",
    nameUz: "Espresso",
    description: "Kuchli qahva",
    price: "4000",
    icon: "☕",
    color: "from-rose-600 to-rose-800",
    category: "Issiq"
  }
];

const categories = ["Barchasi", "Issiq", "Sovuq"];

export default function Drinks() {
  const router = useRouter();
  const [selectedCategory, setSelectedCategory] = useState("Barchasi");
  const [cart, setCart] = useState([]);

  const filteredDrinks = selectedCategory === "Barchasi" 
    ? drinks 
    : drinks.filter(drink => drink.category === selectedCategory);

  const addToCart = (drink) => {
    setCart([...cart, drink]);
  };

  const removeFromCart = (index) => {
    const newCart = [...cart];
    newCart.splice(index, 1);
    setCart(newCart);
  };

  const totalPrice = cart.reduce((sum, item) => sum + parseInt(item.price), 0);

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
                <span className="text-2xl">🥤</span>
              </div>
              <div>
                <h1 className="text-2xl font-bold text-white">Ichimliklar</h1>
                <p className="text-slate-400 text-sm font-medium">Menyu</p>
              </div>
            </div>
            <div className="relative">
              <button className="w-12 h-12 bg-slate-700 rounded-lg flex items-center justify-center text-slate-300 hover:bg-slate-600 transition-colors">
                🛒
                {cart.length > 0 && (
                  <span className="absolute -top-2 -right-2 w-6 h-6 bg-blue-600 rounded-full text-white text-xs font-bold flex items-center justify-center">
                    {cart.length}
                  </span>
                )}
              </button>
            </div>
          </div>
        </div>
      </header>

      <main className="relative z-10 max-w-7xl mx-auto px-4 py-12">
        {/* Hero */}
        <div className="text-center mb-12">
          <h2 className="text-5xl font-bold text-white mb-4">
            Ichimliklar Menyusi
          </h2>
          <p className="text-xl text-slate-400 max-w-2xl mx-auto">
            Bepul qahva va choy! Boshqa ichimliklarni tanlang
          </p>
        </div>

        {/* Categories */}
        <div className="flex justify-center gap-3 mb-12 flex-wrap">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-6 py-2 rounded-lg transition-all duration-200 font-medium ${
                selectedCategory === category
                  ? 'bg-blue-600 text-white'
                  : 'bg-slate-700 text-slate-300 hover:bg-slate-600'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Drinks Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-12">
          {filteredDrinks.map((drink) => (
            <div
              key={drink.id}
              className="bg-slate-800 p-6 rounded-xl border border-slate-700 hover:bg-slate-750 transition-all duration-200"
            >
              <div className="text-5xl mb-4">
                {drink.icon}
              </div>
              <h3 className="text-xl font-bold text-white mb-1">{drink.name}</h3>
              <p className="text-slate-400 text-sm mb-2">{drink.nameUz}</p>
              <p className="text-slate-500 text-sm mb-4">{drink.description}</p>
              <div className="flex items-center justify-between">
                <span className="text-xl font-bold text-white">{drink.price} so'm</span>
                <button
                  onClick={() => addToCart(drink)}
                  className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition-all duration-200 font-medium"
                >
                  +
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Cart Summary */}
        {cart.length > 0 && (
          <div className="fixed bottom-8 left-1/2 transform -translate-x-1/2 bg-slate-800 rounded-xl p-6 border border-slate-700 shadow-lg z-50 max-w-md w-full mx-4">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-bold text-white">Savat</h3>
              <span className="text-slate-400 font-medium">{cart.length} ta</span>
            </div>
            <div className="space-y-2 mb-4 max-h-40 overflow-y-auto">
              {cart.map((item, index) => (
                <div key={index} className="flex items-center justify-between text-slate-300">
                  <span>{item.icon} {item.name}</span>
                  <div className="flex items-center gap-3">
                    <span>{item.price} so'm</span>
                    <button
                      onClick={() => removeFromCart(index)}
                      className="text-red-400 hover:text-red-300"
                    >
                      ✕
                    </button>
                  </div>
                </div>
              ))}
            </div>
            <div className="flex items-center justify-between pt-4 border-t border-slate-700">
              <span className="text-white font-bold">Jami:</span>
              <span className="text-2xl font-bold text-white">{totalPrice} so'm</span>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
