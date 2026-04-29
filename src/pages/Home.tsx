import { useApp } from '../store';
import { products } from '../data';

export function HomePage() {
  const { setPage, addToCart } = useApp();
  const featured = products.filter((p) => ['p1', 'p5', 'p8', 'p13'].includes(p.id));

  return (
    <div className="sparkle-bg">
      {/* Hero */}
      <section className="max-w-7xl mx-auto px-6 pt-12 pb-20 grid md:grid-cols-2 gap-10 items-center">
        <div className="space-y-6">
          <span className="inline-block px-4 py-1.5 bg-pink-200/70 text-pink-800 rounded-full text-xs font-bold uppercase tracking-wider">
            ✨ Sorveteria Artesanal
          </span>
          <h1 className="font-brand text-5xl md:text-7xl bg-gradient-to-r from-pink-600 via-fuchsia-600 to-purple-700 bg-clip-text text-transparent leading-tight">
            ManiMania
          </h1>
          <p className="text-lg md:text-xl text-purple-800 leading-relaxed max-w-lg">
            A sensação de dar a primeira lambida no sorvete num dia quente — agora a um clique de distância. 🍦💜
          </p>
          <div className="flex flex-wrap gap-3">
            <button
              onClick={() => setPage('menu')}
              className="px-7 py-3.5 bg-gradient-to-r from-pink-500 to-fuchsia-600 text-white rounded-full font-bold shadow-xl hover:shadow-2xl hover:scale-105 transition"
            >
              🍨 Ver Cardápio
            </button>
            <button
              onClick={() => setPage('register')}
              className="px-7 py-3.5 bg-white/80 backdrop-blur text-purple-700 rounded-full font-bold shadow-md hover:bg-white transition border border-pink-200"
            >
              Criar Conta
            </button>
          </div>
          <div className="flex gap-6 pt-4">
            <Stat n="14+" label="Sabores" />
            <Stat n="4.9★" label="Avaliação" />
            <Stat n="10k+" label="Pedidos" />
          </div>
        </div>

        <div className="relative">
          <div className="absolute inset-0 bg-gradient-to-br from-pink-300/50 via-fuchsia-300/50 to-purple-300/50 rounded-full blur-3xl"></div>
          <div className="relative aspect-square max-w-md mx-auto">
            {/* Imagem principal */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-72 h-72 md:w-80 md:h-80 rounded-full overflow-hidden shadow-2xl border-8 border-white/80 animate-float">
              <img src="/images/taca-manimania.jpg" alt="Taça ManiMania" className="w-full h-full object-cover" />
            </div>
            {/* Imagens flutuantes ao redor */}
            <div className="absolute top-2 right-2 w-24 h-24 md:w-28 md:h-28 rounded-full overflow-hidden shadow-xl border-4 border-white animate-float" style={{ animationDelay: '0.5s' }}>
              <img src="/images/milkshake-morango.jpg" alt="Milkshake" className="w-full h-full object-cover" />
            </div>
            <div className="absolute bottom-4 left-2 w-24 h-24 md:w-28 md:h-28 rounded-full overflow-hidden shadow-xl border-4 border-white animate-float" style={{ animationDelay: '1s' }}>
              <img src="/images/sorvete-casquinha.jpg" alt="Sorvete" className="w-full h-full object-cover" />
            </div>
            <div className="absolute bottom-6 right-6 w-20 h-20 md:w-24 md:h-24 rounded-full overflow-hidden shadow-xl border-4 border-white animate-float" style={{ animationDelay: '1.5s' }}>
              <img src="/images/torta-chocolate.jpg" alt="Torta" className="w-full h-full object-cover" />
            </div>
            {/* Sparkles */}
            <div className="absolute top-10 left-6 text-4xl animate-pulse">✨</div>
            <div className="absolute bottom-16 right-2 text-3xl animate-pulse" style={{ animationDelay: '0.7s' }}>💜</div>
          </div>
        </div>
      </section>

      {/* Missão */}
      <section className="max-w-5xl mx-auto px-6 py-12">
        <div className="bg-white/70 backdrop-blur rounded-3xl shadow-xl border border-pink-200 p-8 md:p-12">
          <div className="text-center mb-6">
            <h2 className="text-3xl font-bold text-purple-800 mb-2">Nossa Missão & Visão 💜</h2>
            <div className="w-20 h-1 bg-gradient-to-r from-pink-400 to-purple-400 mx-auto rounded-full"></div>
          </div>
          <p className="text-purple-800 text-center leading-relaxed text-lg">
            Oferecer sorvetes de alta qualidade, com sabores únicos e ingredientes selecionados, proporcionando momentos
            de alegria e satisfação aos nossos clientes. Ser o aplicativo preferido dos clientes para pedir sorvetes de
            forma rápida e prática, oferecendo uma <strong className="text-pink-600">experiência digital simples, personalizada e prazerosa</strong>.
          </p>
          <p className="text-purple-700 text-center leading-relaxed mt-4">
            Somos um grupo de estudantes de TGTI (Tecnologia em Gestão da Tecnologia da Informação) que se uniram para
            desenvolver um projeto inovador — uma sorveteria com chatbot interativo, tornando o atendimento mais ágil,
            personalizado e eficiente. ✨
          </p>
        </div>
      </section>

      {/* Featured */}
      <section className="max-w-7xl mx-auto px-6 py-12">
        <div className="text-center mb-10">
          <h2 className="text-3xl md:text-4xl font-bold text-purple-800">Os Queridinhos da Casa 🌟</h2>
          <p className="text-purple-600 mt-2">Os produtos mais pedidos pelos nossos clientes</p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {featured.map((p) => (
            <div
              key={p.id}
              className="bg-white rounded-3xl shadow-lg border border-pink-100 overflow-hidden hover:scale-105 hover:shadow-2xl transition-all"
            >
              <div className={`relative h-44 bg-gradient-to-br ${p.bgColor} overflow-hidden`}>
                {p.image ? (
                  <img src={p.image} alt={p.name} className="absolute inset-0 w-full h-full object-cover hover:scale-110 transition-transform duration-500" loading="lazy" />
                ) : (
                  <div className="absolute inset-0 flex items-center justify-center text-7xl">{p.emoji}</div>
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
                <span className="absolute top-2 left-2 bg-white/90 backdrop-blur text-[10px] font-bold text-purple-700 px-2 py-0.5 rounded-full">
                  {p.emoji} {p.category}
                </span>
              </div>
              <div className="p-5">
                <h3 className="font-bold text-purple-800">{p.name}</h3>
                <p className="text-xs text-purple-500 mt-1 line-clamp-2 h-8">{p.description}</p>
                <div className="mt-4 flex items-center justify-between">
                  <span className="text-lg font-bold text-pink-600">R$ {p.price.toFixed(2)}</span>
                  <button
                    onClick={() => addToCart(p)}
                    className="px-3 py-1.5 bg-gradient-to-r from-pink-500 to-fuchsia-500 text-white rounded-full text-xs font-bold shadow hover:scale-105 transition"
                  >
                    + Adicionar
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Por que escolher */}
      <section className="max-w-7xl mx-auto px-6 py-12">
        <div className="text-center mb-10">
          <h2 className="text-3xl font-bold text-purple-800">Por que escolher a ManiMania? 💕</h2>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          <Feature emoji="🚲" title="Entrega Rápida" desc="Seu sorvete chega geladinho em até 30 minutos!" />
          <Feature emoji="🤖" title="Chatbot IA" desc="Atendimento 24/7 com nossa assistente virtual Mani." />
          <Feature emoji="💳" title="Pagamento Fácil" desc="Pix, cartão ou dinheiro. Você escolhe!" />
        </div>
      </section>

      {/* CTA */}
      <section className="max-w-5xl mx-auto px-6 py-12">
        <div className="bg-gradient-to-r from-pink-500 via-fuchsia-500 to-purple-600 rounded-3xl p-10 text-center text-white shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 text-9xl opacity-20">🍦</div>
          <div className="absolute bottom-0 left-0 text-9xl opacity-20">🍨</div>
          <div className="relative">
            <h2 className="text-3xl md:text-4xl font-brand mb-3">Pronto pra adoçar seu dia?</h2>
            <p className="mb-6 opacity-90">Crie sua conta e ganhe 10% OFF no primeiro pedido!</p>
            <button
              onClick={() => setPage('menu')}
              className="px-8 py-3.5 bg-white text-pink-600 rounded-full font-bold shadow-xl hover:scale-105 transition"
            >
              🍦 Pedir Agora
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}

function Stat({ n, label }: { n: string; label: string }) {
  return (
    <div>
      <div className="text-2xl font-bold text-purple-800">{n}</div>
      <div className="text-xs text-purple-500 uppercase tracking-wider">{label}</div>
    </div>
  );
}

function Feature({ emoji, title, desc }: { emoji: string; title: string; desc: string }) {
  return (
    <div className="bg-white/80 backdrop-blur rounded-2xl p-6 shadow-lg border border-pink-100 text-center hover:scale-105 transition">
      <div className="text-5xl mb-3">{emoji}</div>
      <h3 className="font-bold text-purple-800 mb-2">{title}</h3>
      <p className="text-sm text-purple-600">{desc}</p>
    </div>
  );
}
