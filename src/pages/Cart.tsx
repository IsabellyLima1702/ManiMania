import { useApp } from '../store';

export function CartPage() {
  const { cart, updateQty, removeFromCart, cartTotal, setPage, isAuthenticated } = useApp();

  if (cart.length === 0) {
    return (
      <div className="sparkle-bg min-h-[80vh] flex items-center justify-center px-4 py-12">
        <div className="text-center max-w-md">
          <div className="text-8xl mb-4 animate-float inline-block">🛒</div>
          <h2 className="text-2xl font-bold text-purple-800 mb-2">Seu carrinho está vazio</h2>
          <p className="text-purple-600 mb-6">Que tal adicionar uns sorvetinhos pra alegrar o dia? 💜</p>
          <button
            onClick={() => setPage('menu')}
            className="px-7 py-3 bg-gradient-to-r from-pink-500 to-fuchsia-600 text-white rounded-full font-bold shadow-lg hover:scale-105 transition"
          >
            🍦 Ver Cardápio
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="sparkle-bg min-h-[80vh] py-8">
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        <h1 className="text-3xl font-bold text-purple-800 mb-6">🛒 Meu Carrinho</h1>

        <div className="grid lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-3">
            {cart.map((item) => (
              <div
                key={item.product.id}
                className="bg-white/90 backdrop-blur rounded-2xl shadow-md border border-pink-100 p-4 flex items-center gap-4"
              >
                <div className={`w-20 h-20 rounded-2xl bg-gradient-to-br ${item.product.bgColor} flex items-center justify-center text-4xl flex-shrink-0 overflow-hidden shadow-md`}>
                  {item.product.image ? (
                    <img src={item.product.image} alt={item.product.name} className="w-full h-full object-cover" />
                  ) : (
                    item.product.emoji
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-bold text-purple-800 truncate">{item.product.name}</h3>
                  <p className="text-xs text-purple-500 mt-0.5 line-clamp-1">{item.product.description}</p>
                  <p className="text-pink-600 font-bold mt-1">R$ {item.product.price.toFixed(2)}</p>
                </div>
                <div className="flex flex-col items-end gap-2">
                  <button
                    onClick={() => removeFromCart(item.product.id)}
                    className="text-pink-500 hover:text-red-500 text-sm"
                    aria-label="Remover"
                  >
                    🗑️
                  </button>
                  <div className="flex items-center gap-2 bg-pink-50 rounded-full px-1 py-1">
                    <button
                      onClick={() => updateQty(item.product.id, item.quantity - 1)}
                      className="w-7 h-7 rounded-full bg-white text-pink-600 font-bold shadow-sm hover:scale-110 transition"
                    >
                      −
                    </button>
                    <span className="font-bold text-purple-800 w-6 text-center">{item.quantity}</span>
                    <button
                      onClick={() => updateQty(item.product.id, item.quantity + 1)}
                      className="w-7 h-7 rounded-full bg-gradient-to-br from-pink-500 to-fuchsia-600 text-white font-bold shadow-sm hover:scale-110 transition"
                    >
                      +
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Summary */}
          <div className="lg:col-span-1">
            <div className="bg-white/90 backdrop-blur rounded-3xl shadow-xl border border-pink-200 p-6 sticky top-24">
              <h2 className="font-bold text-purple-800 text-lg mb-4">Resumo do Pedido</h2>
              <div className="space-y-2 text-sm border-b border-pink-100 pb-3 mb-3">
                <Row label="Subtotal" value={`R$ ${cartTotal.toFixed(2)}`} />
                <Row label="Taxa de entrega" value="R$ 5,00" />
                <Row label="Desconto" value="- R$ 0,00" highlight />
              </div>
              <div className="flex justify-between items-baseline mb-5">
                <span className="font-bold text-purple-800">Total</span>
                <span className="text-2xl font-bold text-pink-600">R$ {(cartTotal + 5).toFixed(2)}</span>
              </div>

              <button
                onClick={() => {
                  if (!isAuthenticated) {
                    setPage('login');
                  } else {
                    setPage('checkout');
                  }
                }}
                className="w-full py-3.5 bg-gradient-to-r from-pink-500 to-fuchsia-600 text-white rounded-full font-bold shadow-lg hover:scale-[1.02] transition"
              >
                Ir para o Checkout ➜
              </button>
              <button
                onClick={() => setPage('menu')}
                className="w-full mt-2 py-2.5 text-purple-600 hover:text-pink-600 text-sm font-semibold"
              >
                Continuar comprando
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Row({ label, value, highlight }: { label: string; value: string; highlight?: boolean }) {
  return (
    <div className="flex justify-between">
      <span className="text-purple-600">{label}</span>
      <span className={highlight ? 'text-green-600 font-semibold' : 'text-purple-800 font-semibold'}>{value}</span>
    </div>
  );
}
