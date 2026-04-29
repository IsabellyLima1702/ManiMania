import { useApp } from '../store';
import { Logo } from './Logo';

export function Header() {
  const { setPage, isAuthenticated, cartCount, page, user, setUser } = useApp();

  const navItems: Array<{ id: any; label: string }> = [
    { id: 'home', label: 'Início' },
    { id: 'menu', label: 'Cardápio' },
    { id: 'orders', label: 'Pedidos' },
  ];

  return (
    <header className="sticky top-0 z-40 backdrop-blur-md bg-white/70 border-b border-pink-100 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex items-center justify-between gap-4">
        <button onClick={() => setPage('home')} className="cursor-pointer">
          <Logo />
        </button>

        <nav className="hidden md:flex items-center gap-2">
          {navItems.map((n) => (
            <button
              key={n.id}
              onClick={() => setPage(n.id)}
              className={`px-4 py-2 rounded-full text-sm font-semibold transition ${
                page === n.id
                  ? 'bg-gradient-to-r from-pink-400 to-purple-400 text-white shadow-md'
                  : 'text-purple-700 hover:bg-pink-100'
              }`}
            >
              {n.label}
            </button>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setPage('cart')}
            className="relative p-2.5 rounded-full bg-gradient-to-br from-pink-100 to-purple-100 hover:from-pink-200 hover:to-purple-200 transition shadow-sm"
            aria-label="Carrinho"
          >
            <span className="text-xl">🛒</span>
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-gradient-to-br from-pink-500 to-fuchsia-600 text-white text-[10px] font-bold rounded-full h-5 w-5 flex items-center justify-center shadow-md">
                {cartCount}
              </span>
            )}
          </button>

          {isAuthenticated ? (
            <div className="flex items-center gap-2">
              <button
                onClick={() => setPage('profile')}
                className="hidden sm:flex items-center gap-2 px-3 py-2 rounded-full bg-white/80 hover:bg-white transition shadow-sm"
              >
                <span className="w-7 h-7 rounded-full bg-gradient-to-br from-pink-400 to-purple-500 flex items-center justify-center text-white text-xs font-bold">
                  {user?.name.charAt(0)}
                </span>
                <span className="text-sm font-semibold text-purple-800 max-w-[100px] truncate">
                  {user?.name.split(' ')[0]}
                </span>
              </button>
              <button
                onClick={() => {
                  setUser(null);
                  setPage('home');
                }}
                className="text-xs text-pink-600 hover:text-pink-800 px-2"
                title="Sair"
              >
                Sair
              </button>
            </div>
          ) : (
            <button
              onClick={() => setPage('login')}
              className="px-4 py-2 rounded-full bg-gradient-to-r from-pink-500 to-fuchsia-500 text-white text-sm font-semibold shadow-md hover:shadow-lg transition"
            >
              Entrar
            </button>
          )}
        </div>
      </div>

      {/* Mobile nav */}
      <div className="md:hidden flex justify-around bg-white/60 border-t border-pink-100 py-1.5">
        {navItems.map((n) => (
          <button
            key={n.id}
            onClick={() => setPage(n.id)}
            className={`px-3 py-1 rounded-full text-xs font-semibold ${
              page === n.id ? 'bg-pink-200 text-purple-700' : 'text-purple-600'
            }`}
          >
            {n.label}
          </button>
        ))}
      </div>
    </header>
  );
}
