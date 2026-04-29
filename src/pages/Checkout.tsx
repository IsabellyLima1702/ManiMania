import { useState } from 'react';
import { useApp } from '../store';

export function CheckoutPage() {
  const { cart, cartTotal, placeOrder, setPage } = useApp();
  const [payment, setPayment] = useState<string>('Pix');
  const [notes, setNotes] = useState('');
  const [success, setSuccess] = useState<string | null>(null);

  if (cart.length === 0 && !success) {
    return (
      <div className="sparkle-bg min-h-[80vh] flex items-center justify-center">
        <div className="text-center">
          <p className="text-purple-700 mb-4">Seu carrinho está vazio</p>
          <button onClick={() => setPage('menu')} className="px-6 py-2.5 bg-pink-500 text-white rounded-full font-bold">
            Ir ao Cardápio
          </button>
        </div>
      </div>
    );
  }

  const finalize = () => {
    const order = placeOrder(payment, notes);
    setSuccess(order.id);
  };

  if (success) {
    return (
      <div className="sparkle-bg min-h-[80vh] flex items-center justify-center px-4 py-12">
        <div className="bg-white/90 backdrop-blur rounded-3xl shadow-2xl border border-pink-200 p-10 max-w-md text-center animate-slide-up">
          <div className="text-7xl mb-4 animate-wiggle inline-block">🎉</div>
          <h2 className="text-2xl font-bold text-purple-800 mb-2">Pedido confirmado!</h2>
          <p className="text-purple-600 mb-1">Seu pedido</p>
          <p className="font-brand text-3xl text-pink-600 mb-4">{success}</p>
          <p className="text-sm text-purple-600 mb-6">
            Já estamos preparando com muito carinho! 💜 Acompanhe pelo menu de pedidos.
          </p>
          <div className="flex gap-3">
            <button
              onClick={() => setPage('orders')}
              className="flex-1 py-3 bg-gradient-to-r from-pink-500 to-fuchsia-600 text-white rounded-full font-bold shadow-lg"
            >
              Ver Pedidos
            </button>
            <button onClick={() => setPage('menu')} className="flex-1 py-3 bg-pink-100 text-purple-700 rounded-full font-bold">
              Pedir mais
            </button>
          </div>
        </div>
      </div>
    );
  }

  const total = cartTotal + 5;

  return (
    <div className="sparkle-bg min-h-[80vh] py-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        <h1 className="text-3xl font-bold text-purple-800 mb-6">💳 Checkout</h1>

        <div className="grid lg:grid-cols-2 gap-6">
          {/* Items */}
          <div className="bg-white/90 backdrop-blur rounded-3xl shadow-lg border border-pink-100 p-6">
            <h2 className="font-bold text-purple-800 mb-4">Seu pedido</h2>
            <div className="space-y-3 max-h-72 overflow-y-auto pr-2">
              {cart.map((i) => (
                <div key={i.product.id} className="flex justify-between items-center text-sm border-b border-pink-50 pb-2">
                  <div className="flex items-center gap-3">
                    <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${i.product.bgColor} overflow-hidden flex items-center justify-center text-2xl flex-shrink-0`}>
                      {i.product.image ? (
                        <img src={i.product.image} alt={i.product.name} className="w-full h-full object-cover" />
                      ) : (
                        i.product.emoji
                      )}
                    </div>
                    <div>
                      <p className="font-semibold text-purple-800">{i.product.name}</p>
                      <p className="text-xs text-purple-500">{i.quantity}x R$ {i.product.price.toFixed(2)}</p>
                    </div>
                  </div>
                  <span className="font-bold text-pink-600">R$ {(i.quantity * i.product.price).toFixed(2)}</span>
                </div>
              ))}
            </div>

            <div className="border-t border-pink-200 pt-4 mt-4 space-y-2 text-sm">
              <div className="flex justify-between"><span>Subtotal</span><span>R$ {cartTotal.toFixed(2)}</span></div>
              <div className="flex justify-between"><span>Entrega</span><span>R$ 5,00</span></div>
              <div className="flex justify-between font-bold text-lg text-purple-800 pt-2 border-t border-pink-100">
                <span>Total</span>
                <span className="text-pink-600">R$ {total.toFixed(2)}</span>
              </div>
            </div>
          </div>

          {/* Payment */}
          <div className="bg-white/90 backdrop-blur rounded-3xl shadow-lg border border-pink-100 p-6">
            <h2 className="font-bold text-purple-800 mb-4">Forma de pagamento</h2>
            <div className="space-y-2 mb-5">
              <PaymentOption icon="💳" name="Cartão" desc="Crédito ou débito" active={payment === 'Cartão'} onClick={() => setPayment('Cartão')} />
              <PaymentOption icon="📱" name="Pix" desc="Confirmação instantânea" active={payment === 'Pix'} onClick={() => setPayment('Pix')} />
              <PaymentOption icon="💵" name="Dinheiro" desc="Pagamento na entrega" active={payment === 'Dinheiro'} onClick={() => setPayment('Dinheiro')} />
            </div>

            <label className="block text-sm font-semibold text-purple-700 mb-1">Observações</label>
            <textarea
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              rows={3}
              placeholder="Ex: sem cobertura, calda à parte..."
              className="w-full px-4 py-3 rounded-2xl bg-pink-50 border border-pink-200 focus:outline-none focus:ring-2 focus:ring-fuchsia-300 text-sm"
            />

            <button
              onClick={finalize}
              className="w-full mt-5 py-4 bg-gradient-to-r from-pink-500 to-fuchsia-600 text-white rounded-full font-bold shadow-xl hover:scale-[1.02] transition text-lg"
            >
              🍦 Finalizar compra · R$ {total.toFixed(2)}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function PaymentOption({ icon, name, desc, active, onClick }: { icon: string; name: string; desc: string; active: boolean; onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className={`w-full flex items-center gap-3 p-3.5 rounded-2xl border-2 transition ${
        active
          ? 'border-pink-400 bg-pink-50 shadow-md scale-[1.02]'
          : 'border-pink-100 bg-white hover:border-pink-200'
      }`}
    >
      <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-pink-200 to-fuchsia-200 flex items-center justify-center text-2xl">
        {icon}
      </div>
      <div className="text-left flex-1">
        <p className="font-bold text-purple-800">{name}</p>
        <p className="text-xs text-purple-500">{desc}</p>
      </div>
      <div className={`w-5 h-5 rounded-full border-2 ${active ? 'border-pink-500 bg-pink-500' : 'border-pink-200'} flex items-center justify-center`}>
        {active && <span className="w-2 h-2 bg-white rounded-full" />}
      </div>
    </button>
  );
}
