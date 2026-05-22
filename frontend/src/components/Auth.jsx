import React, { useState } from 'react';

function Auth({ onLoginSuccess }) {
  const [isRegister, setIsRegister] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    const endpoint = isRegister ? 'register' : 'login';
    const payload = isRegister ? { name, email, password } : { email, password };

    try {
      const response = await fetch(`http://localhost:5000/api/auth/${endpoint}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      const data = await response.json();
      if (!response.ok) throw new Error(data.message || 'Помилка доступу...');

      onLoginSuccess(data);
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="w-full">
      <h2 className="text-xl font-bold text-center mb-6 border-b-2 border-dashed border-cozy-muted/40 pb-3">
        {isRegister ? 'Створити щоденник' : 'Відкрити щоденник'}
      </h2>

      {error && (
        <div className="bg-mood-sad/20 border border-mood-sad text-cozy-brown text-sm p-2 rounded-xl mb-4 text-center">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-5">
        {isRegister && (
          <div>
            <label className="block text-xs font-bold mb-1 uppercase tracking-wider">Твоє ім'я</label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full bg-bg-cream border-2 border-cozy-brown rounded-xl px-3 py-2 text-sm focus:outline-none focus:border-mood-happy transition-colors"
            />
          </div>
        )}

        <div>
          <label className="block text-xs font-bold mb-1 uppercase tracking-wider">Електронна пошта</label>
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full bg-bg-cream border-2 border-cozy-brown rounded-xl px-3 py-2 text-sm focus:outline-none focus:border-mood-happy transition-colors"
          />
        </div>

        <div>
          <label className="block text-xs font-bold mb-1 uppercase tracking-wider">Пароль</label>
          <input
            type="password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full bg-bg-cream border-2 border-cozy-brown rounded-xl px-3 py-2 text-sm focus:outline-none focus:border-mood-happy transition-colors"
          />
        </div>

        <button
          type="submit"
          className="w-full bg-mood-happy hover:bg-mood-happy/95 border-2 border-cozy-brown font-bold py-2.5 rounded-xl text-sm transition-all shadow-[3px_3px_0px_0px_rgba(74,55,40,1)] active:translate-x-[2px] active:translate-y-[2px] active:shadow-none cursor-pointer"
        >
          {isRegister ? 'Зареєструватися' : 'Увійти'}
        </button>
      </form>

      <div className="mt-6 text-center">
        <button
          type="button"
          onClick={() => { setIsRegister(!isRegister); setError(''); }}
          className="text-cozy-muted underline hover:text-cozy-brown text-xs font-medium cursor-pointer"
        >
          {isRegister ? 'Вже маю акаунт? Увійти' : 'Немає акаунту? Зареєструватися'}
        </button>
      </div>
    </div>
  );
}

export default Auth;