import React, { useState } from 'react';
import Auth from './components/Auth';
import Dashboard from './components/Dashboard';

function App() {
  const [user, setUser] = useState(null);
  const [currentTheme, setCurrentTheme] = useState('theme-cream');

  const themeBgClass = 
    currentTheme === 'theme-forest' ? 'bg-[#E8EFE9]' : 
    currentTheme === 'theme-lavender' ? 'bg-[#EFEBF7]' : 
    'bg-[#F7F4EB]';

  return (
    <div className={`min-h-screen ${themeBgClass} p-6 flex flex-col items-center justify-center transition-colors duration-500`}>
      
      <header className="mb-6 text-center flex flex-col items-center gap-2 select-none">
        <span className="text-5xl"></span>
        <h1 className="text-3xl font-bold tracking-wide uppercase">Mood & Planner</h1>
        {user && (
          <p className="text-sm opacity-70 mt-1">
            Привіт, <span className="font-semibold">{user.name}</span>! Затишного дня ♡ 
          </p>
        )}
      </header>

      <main className="w-[95%] sm:w-[90%] max-w-md bg-[#FBF9F4] border-2 border-current rounded-3xl p-6 sm:p-10 shadow-[6px_6px_0px_0px_rgba(74,55,40,1)] transition-colors duration-300">
        {!user ? (
          <Auth onLoginSuccess={(userData) => setUser(userData)} />
        ) : (
          <Dashboard 
            user={user} 
            onLogout={() => setUser(null)} 
            currentTheme={currentTheme} 
            setCurrentTheme={setCurrentTheme} 
          />
        )}
      </main>
    </div>
  );
}

export default App;