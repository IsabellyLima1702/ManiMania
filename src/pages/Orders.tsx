import { useApp } from '../store';

const statusStyle: Record<string, string> = {
  'Em progresso': 'bg-yellow-100 text-yellow-700 border-yellow-300',
  'Em entrega': 'bg-blue-100 text-blue-700 border-blue-300',
  'Finalizado': 'bg-green-100 text-green-700 border-green-300',
};

const statusEmoji: Record<string, string> = {
  'Em progresso': '⏳',
  'Em entrega': '🚲',
  'Finalizado': '✅',
};

export function OrdersPage() {
  const { orders, setPage } = useApp();

  return (
    <div className="sparkle-bg min-h-[80vh] py-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        <h1 className="text-3xl font-bold text-purple-800 mb-2">📦 Meus Pedidos</h1>
        <p className="text-purple-600 mb-6">Acompanhe seus pedidos em tempo real</p>

        {orders.length === 0 ? (
          <div className="bg-white/80 rounded-3xl p-12 text-center shadow-lg border border-pink-100">
            <div className="text-6xl mb-3">📭</div>
            <p className="text-purple-700 mb-4">Você ainda não fez pedidos</p>
            <button onClick={() => setPage('menu')} className="px-6 py-2.5 bg-pink-500 text-white rounded-full font-bold">
              Fazer primeiro pedido 🍦
            </button>
          </div>
        ) : (
          <div className="space-y-4">
            {orders.map((o) => (
              <div key={o.id} className="bg-white/90 backdrop-blur rounded-3xl shadow-lg border border-pink-100 p-5 hover:shadow-xl transition">
                <div className="flex items-start justify-between mb-3 pb-3 border-b border-pink-100">
                  <div>
                    <p className="font-brand text-xl text-purple-800">{o.id}</p>
                    <p className="text-xs text-purple-500">{o.date} · {o.paymentMethod}</p>
                  </div>
                  <span className={`px-3 py-1 rounded-full text-xs font-bold border ${statusStyle[o.status]}`}>
                    {statusEmoji[o.status]} {o.status}
                  </span>
                </div>

                <div className="space-y-2">
                  {o.items.map((it, idx) => (
                    <div key={idx} className="flex items-center justify-between text-sm">
                      <div className="flex items-center gap-3">
                        <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${it.product.bgColor} overflow-hidden flex items-center justify-center text-2xl flex-shrink-0 shadow-sm`}>
                          {it.product.image ? (
                            <img src={it.product.image} alt={it.product.name} className="w-full h-full object-cover" />
                          ) : (
                            it.product.emoji
                          )}
                        </div>
                        <div>
                          <p className="font-semibold text-purple-800">{it.quantity}x {it.product.name}</p>
                          <p className="text-xs text-purple-500">R$ {it.product.price.toFixed(2)} cada</p>
                        </div>
                      </div>
                      <span className="font-bold text-pink-600">R$ {(it.quantity * it.product.price).toFixed(2)}</span>
                    </div>
                  ))}
                </div>

                <div className="flex items-center justify-between mt-3 pt-3 border-t border-pink-100">
                  <span className="text-sm text-purple-600">Total</span>
                  <span className="text-xl font-bold text-pink-600">R$ {o.total.toFixed(2)}</span>
                </div>

                {o.status !== 'Finalizado' && (
                  <div className="mt-3 flex items-center gap-2 text-xs text-purple-600 bg-pink-50 rounded-full px-3 py-2">
                    <span className="w-2 h-2 rounded-full bg-pink-400 animate-pulse" />
                    Acompanhe seu pedido pelo aplicativo
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
