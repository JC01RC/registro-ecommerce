import React, { useState } from 'react';

interface FormRegistro {
  usuario: string;
  email: string;
  password: string;
}

export const App: React.FC = () => {
  const [form, setForm] = useState<FormRegistro>({
    usuario: '',
    email: '',
    password: '',
  });

  const [error, setError] = useState<string>('');
  const [mensajeExito, setMensajeExito] = useState<string>('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
    setError('');
    setMensajeExito('');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!form.usuario.trim() || !form.email.trim() || !form.password.trim()) {
      setError('Por favor, completa todos los campos.');
      return;
    }

    const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!regexEmail.test(form.email)) {
      setError('Por favor, ingresa un correo electrónico válido.');
      return;
    }

    if (form.password.length < 6) {
      setError('La contraseña debe tener al menos 6 caracteres.');
      return;
    }

    setMensajeExito(`¡Registro exitoso! ¡Bienvenido, ${form.usuario}!`);
    setError('');
    setForm({
      usuario: '',
      email: '',
      password: '',
    });
  };

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 flex items-center justify-center p-4">
      <div className="max-w-md w-full bg-slate-800 rounded-2xl shadow-2xl p-6 md:p-8 border border-slate-700">
        <div className="text-center mb-8">
          <span className="text-xs font-semibold tracking-wider text-emerald-400 uppercase">
            E-Commerce
          </span>
          <h1 className="text-3xl font-extrabold text-white mt-1">
            Crear Cuenta
          </h1>
          <p className="text-sm text-slate-400 mt-2">
            Regístrate para empezar a comprar en la plataforma.
          </p>
        </div>

        {mensajeExito && (
          <div className="mb-6 p-4 bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-sm rounded-xl text-center font-medium">
            {mensajeExito}
          </div>
        )}

        {error && (
          <div className="mb-6 p-4 bg-rose-500/10 border border-rose-500/30 text-rose-400 text-sm rounded-xl text-center font-medium">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label
              htmlFor="usuario"
              className="block text-sm font-medium text-slate-300 mb-1.5"
            >
              Nombre de usuario
            </label>
            <input
              id="usuario"
              name="usuario"
              type="text"
              value={form.usuario}
              onChange={handleChange}
              placeholder="Ej. juanperez"
              className="w-full px-4 py-2.5 bg-slate-900 border border-slate-700 rounded-xl text-slate-100 placeholder-slate-500 focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-all"
            />
          </div>

          <div>
            <label
              htmlFor="email"
              className="block text-sm font-medium text-slate-300 mb-1.5"
            >
              Correo electrónico
            </label>
            <input
              id="email"
              name="email"
              type="email"
              value={form.email}
              onChange={handleChange}
              placeholder="usuario@correo.com"
              className="w-full px-4 py-2.5 bg-slate-900 border border-slate-700 rounded-xl text-slate-100 placeholder-slate-500 focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-all"
            />
          </div>

          <div>
            <label
              htmlFor="password"
              className="block text-sm font-medium text-slate-300 mb-1.5"
            >
              Contraseña
            </label>
            <input
              id="password"
              name="password"
              type="password"
              value={form.password}
              onChange={handleChange}
              placeholder="••••••••"
              className="w-full px-4 py-2.5 bg-slate-900 border border-slate-700 rounded-xl text-slate-100 placeholder-slate-500 focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-all"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-emerald-600 hover:bg-emerald-500 text-white font-semibold py-3 px-4 rounded-xl transition-all duration-200 shadow-lg shadow-emerald-600/30 focus:outline-none focus:ring-2 focus:ring-emerald-400"
          >
            Registrar
          </button>
        </form>
      </div>
    </div>
  );
};

export default App;