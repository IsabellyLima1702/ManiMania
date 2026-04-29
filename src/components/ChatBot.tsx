import { useState, useRef, useEffect } from 'react';
import type { ChatMessage } from '../types';
import { products } from '../data';
import { useApp } from '../store';

const suggestions = [
  'Quais sabores vocês têm?',
  'Qual o horário de funcionamento?',
  'Tem promoção hoje?',
  'Qual milkshake você indica?',
  'Como faço um pedido?',
];

function generateBotReply(input: string, ctx: { setPage: any; addToCart: any }): string {
  const t = input.toLowerCase().trim();

  // Saudação
  if (/^(oi|olá|ola|bom dia|boa tarde|boa noite|hello|hey|e a[ií])/.test(t)) {
    return 'Oiii! 🍦 Que delícia te ver por aqui! Eu sou a Mani, assistente virtual da ManiMania 💜 Como posso te ajudar hoje? Posso te mostrar nosso cardápio, indicar sabores ou ajudar com seu pedido!';
  }

  // Cardápio / sabores
  if (/(sabor|cardápio|cardapio|menu|tem o que|opç|opc)/.test(t)) {
    const sorvetes = products.filter((p) => p.category === 'Sorvetes').slice(0, 4).map((p) => `• ${p.name} - R$ ${p.price.toFixed(2)}`).join('\n');
    return `Nosso cardápio está cheio de delícias! 🍨\n\nAlguns destaques:\n${sorvetes}\n\nTemos também milkshakes, taças especiais, tortas geladas e combos! Quer que eu abra o cardápio completo? 😋`;
  }

  // Milkshake
  if (/milkshake|shake/.test(t)) {
    return 'Nossos milkshakes são CREMOSÍSSIMOS! 🥤 Recomendo muito o **Milkshake Ovomaltine (R$ 13,00)** com aquela crocância, ou o clássico **Chocolate (R$ 12,00)**. Qual você quer experimentar?';
  }

  // Promoção
  if (/promo|desconto|oferta|barato|cupom/.test(t)) {
    return '🎁 Hoje temos o **Combo Casual** por R$ 28,00 (2 milkshakes + 1 taça pequena) e o **Combo Família** por R$ 65,00! Use o cupom **MANI10** no checkout para 10% off em pedidos acima de R$ 30. 💕';
  }

  // Horário
  if (/horário|horario|aberto|fecha|abre|funciona/.test(t)) {
    return '🕒 Estamos abertos **todos os dias das 11h às 23h**! Pode vir quando quiser, seu sorvete favorito está esperando 🍦✨';
  }

  // Endereço / entrega
  if (/endereço|endereco|onde|fica|entrega|delivery|local/.test(t)) {
    return '📍 Nossa loja fica na **Rua dos Sorvetes, 100**! Fazemos entrega via app em um raio de 5km. A taxa de entrega é calculada no checkout. 🚲';
  }

  // Pagamento
  if (/pagamento|pagar|pix|cartão|cartao|dinheiro/.test(t)) {
    return '💳 Aceitamos **Pix, Cartão de Crédito/Débito e Dinheiro**! Tudo no nosso checkout super seguro. Pix tem confirmação na hora 😉';
  }

  // Pedido
  if (/pedido|pedir|comprar|finalizar|carrinho|como faço/.test(t)) {
    return 'É super fácil! 🛒\n\n1️⃣ Acesse o **Cardápio**\n2️⃣ Adicione os itens ao carrinho\n3️⃣ Vá para o **Checkout**\n4️⃣ Escolha o pagamento e finalize!\n\nQuer que eu te leve ao cardápio agora? Digite "abrir cardápio" 😄';
  }

  if (/abrir cardápio|abrir cardapio|ir.*cardápio|ir.*menu/.test(t)) {
    setTimeout(() => ctx.setPage('menu'), 600);
    return 'Já abrindo o cardápio pra você! 🍦💨';
  }

  // Recomendação
  if (/recomenda|indica|sugere|melhor|favorito|qual/.test(t)) {
    return '😍 Meus TOP 3 favoritos:\n\n🥇 **Taça ManiMania** (R$ 18,00) - clássica e perfeita\n🥈 **Milkshake Ovomaltine** (R$ 13,00) - crocância de outro nível\n🥉 **Morango Cremoso** (R$ 7,00) - suave e refrescante\n\nQual te chamou mais atenção? 💕';
  }

  // Vegano / lactose
  if (/vegan|lactose|leite|sem açucar|sem acucar|diet/.test(t)) {
    return '🌱 Sim! Temos opções **veganas, sem lactose e sem açúcar adicionado** — pergunte no balcão pelos sabores do dia! Cuidamos de você com carinho 💜';
  }

  // Agradecer
  if (/obrigad|valeu|brigad|thanks|tks/.test(t)) {
    return 'Imagina! 🥰 Foi um prazer te ajudar. Volte sempre que quiser uma dose de açúcar e simpatia! 🍦💕';
  }

  // Tchau
  if (/tchau|até|ate logo|bye|flw/.test(t)) {
    return 'Tchau tchauzinho! Te espero pra um sorvete em breve! 🍦👋✨';
  }

  return `Hmm, deixa eu pensar... 🤔 Não entendi 100%, mas posso te ajudar com:\n\n🍨 Cardápio e sabores\n🕒 Horário de funcionamento\n💳 Formas de pagamento\n📦 Como fazer um pedido\n🎁 Promoções do dia\n\nDigite uma das sugestões abaixo ou refaça sua pergunta! 💜`;
}

export function ChatBot() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState('');
  const [typing, setTyping] = useState(false);
  const { setPage, addToCart } = useApp();
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'm0',
      role: 'bot',
      text: 'Oi! Eu sou a **Mani**, sua assistente virtual da ManiMania 🍦💜\n\nPosso te ajudar com cardápio, pedidos, promoções e muito mais! Como posso ajudar hoje?',
      timestamp: Date.now(),
    },
  ]);

  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, typing, open]);

  const send = (text: string) => {
    const value = text.trim();
    if (!value) return;
    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      role: 'user',
      text: value,
      timestamp: Date.now(),
    };
    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setTyping(true);

    setTimeout(() => {
      const reply = generateBotReply(value, { setPage, addToCart });
      const botMsg: ChatMessage = {
        id: `b-${Date.now()}`,
        role: 'bot',
        text: reply,
        timestamp: Date.now(),
      };
      setMessages((prev) => [...prev, botMsg]);
      setTyping(false);
    }, 800 + Math.random() * 600);
  };

  const formatText = (txt: string) =>
    txt
      .split('\n')
      .map((line, i) => (
        <p key={i} className="leading-relaxed">
          {line.split(/(\*\*[^*]+\*\*)/g).map((part, j) =>
            part.startsWith('**') && part.endsWith('**') ? (
              <strong key={j} className="font-bold">
                {part.slice(2, -2)}
              </strong>
            ) : (
              <span key={j}>{part}</span>
            ),
          )}
        </p>
      ));

  return (
    <>
      {/* Floating button */}
      <button
        onClick={() => setOpen((o) => !o)}
        className="fixed bottom-6 right-6 z-50 w-16 h-16 rounded-full bg-gradient-to-br from-pink-500 via-fuchsia-500 to-purple-600 text-white shadow-2xl hover:scale-110 transition-transform flex items-center justify-center text-3xl animate-pulse-soft"
        aria-label="Abrir chat"
      >
        {open ? '✕' : '💬'}
      </button>

      {/* Chat window */}
      {open && (
        <div className="fixed bottom-24 right-4 sm:right-6 z-50 w-[calc(100vw-2rem)] sm:w-96 h-[550px] max-h-[80vh] bg-white rounded-3xl shadow-2xl border border-pink-200 flex flex-col overflow-hidden animate-slide-up">
          {/* Header */}
          <div className="bg-gradient-to-r from-pink-500 via-fuchsia-500 to-purple-600 p-4 text-white flex items-center gap-3">
            <div className="w-11 h-11 rounded-full bg-white/30 backdrop-blur flex items-center justify-center text-2xl border-2 border-white/40">
              🤖
            </div>
            <div className="flex-1">
              <div className="font-bold text-base">Mani · IA Assistant</div>
              <div className="text-xs flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-green-300 animate-pulse"></span>
                Online · Responde na hora
              </div>
            </div>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-gradient-to-b from-pink-50/50 to-purple-50/50">
            {messages.map((m) => (
              <div
                key={m.id}
                className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'} animate-slide-up`}
              >
                <div
                  className={`max-w-[85%] px-4 py-2.5 rounded-2xl text-sm whitespace-pre-line ${
                    m.role === 'user'
                      ? 'bg-gradient-to-br from-pink-500 to-fuchsia-600 text-white rounded-br-sm shadow-md'
                      : 'bg-white text-purple-900 rounded-bl-sm shadow-sm border border-pink-100'
                  }`}
                >
                  {formatText(m.text)}
                </div>
              </div>
            ))}
            {typing && (
              <div className="flex justify-start">
                <div className="bg-white rounded-2xl rounded-bl-sm px-4 py-3 shadow-sm border border-pink-100 flex gap-1.5">
                  <span className="typing-dot w-2 h-2 rounded-full bg-pink-400"></span>
                  <span className="typing-dot w-2 h-2 rounded-full bg-fuchsia-400"></span>
                  <span className="typing-dot w-2 h-2 rounded-full bg-purple-400"></span>
                </div>
              </div>
            )}
            <div ref={endRef} />
          </div>

          {/* Quick suggestions */}
          {messages.length <= 2 && (
            <div className="px-3 pb-2 flex gap-2 overflow-x-auto">
              {suggestions.map((s) => (
                <button
                  key={s}
                  onClick={() => send(s)}
                  className="flex-shrink-0 px-3 py-1.5 text-xs bg-white border border-pink-200 hover:bg-pink-50 text-purple-700 rounded-full font-medium transition"
                >
                  {s}
                </button>
              ))}
            </div>
          )}

          {/* Input */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              send(input);
            }}
            className="p-3 border-t border-pink-100 bg-white flex gap-2"
          >
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Digite sua mensagem..."
              className="flex-1 px-4 py-2.5 rounded-full bg-pink-50 border border-pink-200 focus:outline-none focus:ring-2 focus:ring-fuchsia-300 text-sm"
            />
            <button
              type="submit"
              className="w-10 h-10 rounded-full bg-gradient-to-br from-pink-500 to-fuchsia-600 text-white flex items-center justify-center shadow-md hover:scale-105 transition"
              aria-label="Enviar"
            >
              ➤
            </button>
          </form>
        </div>
      )}
    </>
  );
}
