import { useState, useMemo } from 'react';
import { useApp } from '../store';
import { products, categories } from '../data';
import type { Category } from '../types';

export function MenuPage() {
  const { addToCart, cart } = useApp();
  const [activeCat, setActiveCat] = useState<Category | 'Todos'>('Todos');
  const [search, setSearch] = useState('');

  const filtered = useMemo(() => {
    return products.filter((p) => {
      const matchCat = activeCat === 'Todos' || p.category === activeCat;
      const matchSearch = p.name.toLowerCase().includes(search.toLowerCase()) || p.description.toLowerCase().includes(search.toLowerCase());
      return matchCat && matchSearch;
    });
  }, [activeCat, search]);

  const isInCart = (id: string) => cart.find((c) => c.product.id === id);

  return (
    <div className="sparkle-bg min-h-[80vh] py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-6">
          <h1 className="text-3xl md:text-4xl font-bold text-purple-800">Cardápio 🍦</h1>
          <p className="text-purple-600 mt-1">O que vai pedir hoje? 💜</p>
        </div>

        {/* Search */}
        <div className="max-w-xl mx-auto mb-6">
          <div className="relative">
            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-lg">🔍</span>
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="O que vai pedir hoje?"
              className="w-full pl-12 pr-4 py-3.5 rounded-full bg-white/80 backdrop-blur border border-pink-200 focus:outline-none focus:ring-2 focus:ring-fuchsia-300 shadow-md"
            />
          </div>
        </div>

        {/* Categories */}
        <div className="flex gap-2 overflow-x-auto pb-3 mb-6 scrollbar-hide">
          <CatChip label="Todos" emoji="✨" active={activeCat === 'Todos'} onClick={() => setActiveCat('Todos')} />
          {categories.map((c) => (
            <CatChip
              key={c.name}
              label={c.name}
              emoji={c.emoji}
              active={activeCat === c.name}
              onClick={() => setActiveCat(c.name as Category)}
            />
          ))}
        </div>

        {/* Products grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map((p) => {
            const inCart = isInCart(p.id);
            return (
              <div
                key={p.id}
                className="bg-white/90 backdrop-blur rounded-3xl shadow-lg border border-pink-100 overflow-hidden hover:shadow-2xl transition-all hover:-translate-y-1"
              >
                <div className={`relative h-52 bg-gradient-to-br ${p.bgColor} overflow-hidden group`}>
                  {p.image ? (
                    <img
                      src={p.image}
                      alt={p.name}
                      className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      loading="lazy"
                    />
                  ) : (
                    <div className="absolute inset-0 flex items-center justify-center">
                      <span className="text-8xl drop-shadow-lg">{p.emoji}</span>
                    </div>
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent" />
                  <span className="absolute top-3 left-3 bg-white/90 backdrop-blur text-xs font-bold text-purple-700 px-2.5 py-1 rounded-full shadow-md flex items-center gap-1">
                    <span>{p.emoji}</span> {p.category}
                  </span>
                  <button
                    onClick={() => addToCart(p)}
                    className="absolute bottom-3 right-3 bg-gradient-to-r from-pink-500 to-fuchsia-600 text-white text-xs font-bold px-4 py-2 rounded-full shadow-lg hover:scale-105 transition flex items-center gap-1"
                  >
                    {inCart ? `+ ${inCart.quantity}` : '+ Adicionar'}
                  </button>
                </div>
                <div className="p-5">
                  <h3 className="font-bold text-purple-800 text-lg">{p.name}</h3>
                  <p className="text-sm text-purple-500 mt-1 h-10 line-clamp-2">{p.description}</p>
                  <div className="mt-3 flex items-center justify-between">
                    <span className="text-2xl font-bold text-pink-600">R$ {p.price.toFixed(2)}</span>
                    <div className="flex items-center text-yellow-500 text-sm">
                      ⭐ <span className="text-purple-700 ml-1">4.{8 + (p.id.length % 2)}</span>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {filtered.length === 0 && (
          <div className="text-center py-16 text-purple-500">
            <div className="text-6xl mb-3">😔</div>
            <p>Nenhum produto encontrado</p>
          </div>
        )}
      </div>
    </div>
  );
}

function CatChip({ label, emoji, active, onClick }: { label: string; emoji: string; active: boolean; onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className={`flex-shrink-0 px-5 py-2.5 rounded-full font-semibold text-sm transition flex items-center gap-1.5 ${
        active
          ? 'bg-gradient-to-r from-pink-500 to-fuchsia-600 text-white shadow-lg scale-105'
          : 'bg-white/80 text-purple-700 hover:bg-pink-100'
      }`}
    >
      <span>{emoji}</span>
      {label}
    </button>
  );
}
