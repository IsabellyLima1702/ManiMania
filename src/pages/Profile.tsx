import { useApp } from '../store';

export function ProfilePage() {
  const { user, orders, setPage, setUser } = useApp();

  if (!user) {
    return (
      <div className="sparkle-bg min-h-[80vh] flex items-center justify-center">
        <div className="text-center">
          <div className="text-6xl mb-3">🔒</div>
          <p className="text-purple-700 mb-4">Faça login para ver seu perfil</p>
          <button onClick={() => setPage('login')} className="px-6 py-2.5 bg-pink-500 text-white rounded-full font-bold">
            Entrar
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="sparkle-bg min-h-[80vh] py-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-6">
          <h1 className="text-2xl font-bold text-purple-800 italic underline decoration-pink-300 underline-offset-4">
            PERFIL DO CLIENTE
          </h1>
        </div>

        <div className="bg-white/90 backdrop-blur rounded-3xl shadow-xl border border-pink-200 p-6 md:p-8">
          {/* Avatar + name */}
          <div className="flex flex-col items-center mb-6 pb-6 border-b border-pink-100">
            <div className="w-24 h-24 rounded-full bg-gradient-to-br from-pink-400 via-fuchsia-500 to-purple-600 flex items-center justify-center text-4xl font-bold text-white shadow-xl mb-3">
              {user.name.charAt(0).toUpperCase()}
            </div>
            <h2 className="text-xl font-bold text-purple-800">{user.name.toUpperCase()}</h2>
            <p className="text-xs text-purple-500">{user.email}</p>
            <button className="mt-3 px-5 py-1.5 bg-pink-100 text-pink-700 rounded-full text-xs font-bold hover:bg-pink-200 transition">
              ✏️ EDITAR
            </button>
          </div>

          {/* Info */}
          <div className="grid sm:grid-cols-2 gap-4 mb-6">
            <InfoRow icon="📞" label="Telefone" value={user.phone} />
            <InfoRow icon="🎂" label="Data de Nascimento" value={user.birthDate} />
            <InfoRow icon="📍" label="Endereço Principal" value={user.address} />
            <InfoRow icon="💳" label="Métodos de Pagamento" value="Pix, Cartão, Dinheiro" />
          </div>

          {/* History */}
          <div>
            <h3 className="font-bold text-purple-800 mb-3">📜 Histórico de Pedidos</h3>
            <div className="flex gap-2 flex-wrap">
              {orders.map((o) => (
                <button
                  key={o.id}
                  onClick={() => setPage('orders')}
                  className="px-3 py-2 bg-gradient-to-r from-pink-100 to-fuchsia-100 hover:from-pink-200 hover:to-fuchsia-200 transition rounded-xl text-xs"
                >
                  <p className="font-bold text-purple-800">{o.id}</p>
                  <p className="text-purple-500">{o.date}</p>
                </button>
              ))}
            </div>
          </div>

          <div className="mt-8 grid sm:grid-cols-2 gap-3">
            <button className="w-full py-3 bg-pink-50 text-purple-700 rounded-2xl font-bold hover:bg-pink-100 transition flex items-center justify-center gap-2">
              🔑 Alterar senha
            </button>
            <button
              onClick={() => {
                setUser(null);
                setPage('home');
              }}
              className="w-full py-3 bg-gradient-to-r from-pink-500 to-fuchsia-600 text-white rounded-2xl font-bold shadow-lg hover:scale-[1.02] transition flex items-center justify-center gap-2"
            >
              🚪 Sair
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function InfoRow({ icon, label, value }: { icon: string; label: string; value: string }) {
  return (
    <div className="flex items-start gap-3 p-4 bg-pink-50/60 rounded-2xl">
      <div className="text-2xl">{icon}</div>
      <div className="flex-1 min-w-0">
        <p className="text-xs text-purple-500 uppercase tracking-wider">{label}</p>
        <p className="text-sm font-semibold text-purple-800 truncate">{value}</p>
      </div>
    </div>
  );
}
