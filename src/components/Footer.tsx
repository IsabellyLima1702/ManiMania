import { Logo } from './Logo';

export function Footer() {
  return (
    <footer className="mt-16 bg-gradient-to-br from-purple-100 via-pink-100 to-rose-100 border-t border-pink-200">
      <div className="max-w-7xl mx-auto px-6 py-10 grid grid-cols-1 md:grid-cols-4 gap-8">
        <div>
          <Logo />
          <p className="text-sm text-purple-700 mt-3 leading-relaxed">
            A sorveteria mais doce do bairro. Sabores únicos, ingredientes selecionados e um carinho especial em cada pote. 💜
          </p>
        </div>

        <div>
          <h4 className="font-bold text-purple-800 mb-3">Navegação</h4>
          <ul className="space-y-2 text-sm text-purple-700">
            <li>🏠 Início</li>
            <li>🍦 Cardápio</li>
            <li>📦 Meus Pedidos</li>
            <li>👤 Minha Conta</li>
          </ul>
        </div>

        <div>
          <h4 className="font-bold text-purple-800 mb-3">Atendimento</h4>
          <ul className="space-y-2 text-sm text-purple-700">
            <li>📞 (11) 4002-8922</li>
            <li>✉️ contato@manimania.com</li>
            <li>📍 Rua dos Sorvetes, 100</li>
            <li>🕒 Seg-Dom: 11h às 23h</li>
          </ul>
        </div>

        <div>
          <h4 className="font-bold text-purple-800 mb-3">Tecnologia</h4>
          <p className="text-xs text-purple-600 leading-relaxed">
            Desenvolvido por estudantes de TGTI (Tecnologia em Gestão da Tecnologia da Informação) com HTML, CSS, JavaScript e SQL — incluindo um chatbot com IA para auxílio aos clientes.
          </p>
        </div>
      </div>
      <div className="text-center text-xs text-purple-500 py-4 border-t border-pink-200/60">
        © {new Date().getFullYear()} ManiMania Sorveteria — Feito com 💕 e muito sorvete.
      </div>
    </footer>
  );
}
