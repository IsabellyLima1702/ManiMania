import { useState } from 'react';
import { useApp } from '../store';

export function LoginPage() {
  const { login, setPage } = useApp();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [err, setErr] = useState('');

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) {
      setErr('Preencha todos os campos');
      return;
    }
    login(email, password);
    setPage('menu');
  };

  return (
    <div className="sparkle-bg min-h-[80vh] flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md bg-white/80 backdrop-blur-md rounded-3xl shadow-2xl border border-pink-200 p-8">
        <div className="text-center mb-6">
          <div className="text-5xl mb-2">🍦</div>
          <h1 className="text-2xl font-bold text-purple-800 italic underline decoration-pink-300 underline-offset-4">
            ACESSAR SUA CONTA
          </h1>
        </div>

        <form onSubmit={submit} className="space-y-4">
          <Field label="E-mail" icon="✉️" type="email" value={email} onChange={setEmail} />
          <Field label="Senha" icon="🔒" type="password" value={password} onChange={setPassword} />

          {err && <p className="text-pink-600 text-sm text-center">{err}</p>}

          <button
            type="button"
            className="text-xs text-purple-600 hover:text-pink-600 underline w-full text-right"
          >
            Esqueci minha senha
          </button>

          <button
            type="submit"
            className="w-full py-3.5 bg-gradient-to-r from-pink-500 to-fuchsia-600 text-white rounded-full font-bold shadow-lg hover:scale-[1.02] transition"
          >
            ENTRAR
          </button>
        </form>

        <div className="mt-6 text-center">
          <p className="text-sm text-purple-700">Ainda não tem cadastro?</p>
          <button
            onClick={() => setPage('register')}
            className="text-pink-600 font-bold hover:underline mt-1"
          >
            Crie cadastro 💕
          </button>
        </div>
      </div>
    </div>
  );
}

export function RegisterPage() {
  const { register, setPage } = useApp();
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    birthDate: '',
    address: '',
    password: '',
    confirm: '',
  });
  const [err, setErr] = useState('');

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.password) {
      setErr('Preencha os campos obrigatórios');
      return;
    }
    if (form.password !== form.confirm) {
      setErr('As senhas não conferem');
      return;
    }
    register({
      name: form.name,
      email: form.email,
      phone: form.phone || '(11) 90000-0000',
      birthDate: form.birthDate || '01/01/2000',
      address: form.address || 'Endereço não informado',
    });
    setPage('menu');
  };

  return (
    <div className="sparkle-bg min-h-[80vh] flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-lg bg-white/80 backdrop-blur-md rounded-3xl shadow-2xl border border-pink-200 p-8">
        <div className="text-center mb-6">
          <div className="text-5xl mb-2">🎉</div>
          <h1 className="text-2xl font-bold text-purple-800 italic underline decoration-pink-300 underline-offset-4">
            CADASTRO DO CLIENTE
          </h1>
          <p className="text-purple-600 text-sm mt-2">Comece a se deliciar conosco!</p>
        </div>

        <form onSubmit={submit} className="space-y-3">
          <Field label="Nome completo *" icon="👤" value={form.name} onChange={(v) => setForm({ ...form, name: v })} />
          <Field label="E-mail *" icon="✉️" type="email" value={form.email} onChange={(v) => setForm({ ...form, email: v })} />
          <div className="grid grid-cols-2 gap-3">
            <Field label="Telefone" icon="📞" value={form.phone} onChange={(v) => setForm({ ...form, phone: v })} />
            <Field label="Nascimento" icon="🎂" value={form.birthDate} onChange={(v) => setForm({ ...form, birthDate: v })} placeholder="DD/MM/AAAA" />
          </div>
          <Field label="Endereço" icon="📍" value={form.address} onChange={(v) => setForm({ ...form, address: v })} />
          <Field label="Senha *" icon="🔒" type="password" value={form.password} onChange={(v) => setForm({ ...form, password: v })} />
          <Field label="Confirmar Senha *" icon="🔒" type="password" value={form.confirm} onChange={(v) => setForm({ ...form, confirm: v })} />

          {err && <p className="text-pink-600 text-sm text-center">{err}</p>}

          <button
            type="submit"
            className="w-full py-3.5 bg-gradient-to-r from-pink-500 to-fuchsia-600 text-white rounded-full font-bold shadow-lg hover:scale-[1.02] transition mt-4"
          >
            CADASTRAR ➜
          </button>
        </form>

        <p className="text-center text-sm text-purple-700 mt-4">
          Já tem conta?{' '}
          <button onClick={() => setPage('login')} className="text-pink-600 font-bold hover:underline">
            Entrar
          </button>
        </p>
      </div>
    </div>
  );
}

function Field({
  label,
  icon,
  type = 'text',
  value,
  onChange,
  placeholder,
}: {
  label: string;
  icon: string;
  type?: string;
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
}) {
  return (
    <div>
      <label className="block text-xs font-semibold text-purple-700 mb-1 ml-1">{label}</label>
      <div className="relative">
        <span className="absolute left-4 top-1/2 -translate-y-1/2 text-base">{icon}</span>
        <input
          type={type}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          className="w-full pl-11 pr-4 py-3 rounded-full bg-pink-50 border border-pink-200 focus:outline-none focus:ring-2 focus:ring-fuchsia-300 focus:bg-white transition text-sm"
        />
      </div>
    </div>
  );
}
