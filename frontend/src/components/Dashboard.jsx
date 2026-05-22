import React, { useState, useEffect } from 'react';

function Dashboard({ user, onLogout, currentTheme, setCurrentTheme }) {
  const [activeTab, setActiveTab] = useState('today');
  const [mood, setMood] = useState('');
  const [notes, setNotes] = useState('');
  const [todos, setTodos] = useState([]);
  const [newTodo, setNewTodo] = useState('');
  const [waterCups, setWaterCups] = useState(0);
  const [history, setHistory] = useState([]);
  const [advice, setAdvice] = useState('Сьогодні чудовий день, щоб бути собою... ');
  
  const [showPasswordForm, setShowPasswordForm] = useState(false);
  const [oldPassword, setOldPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [passMessage, setPassMessage] = useState({ text: '', isError: false });

  const todayDate = new Date().toISOString().split('T')[0];

  useEffect(() => {
    fetch('https://api.adviceslip.com/advice')
      .then(res => res.json())
      .then(data => {
        if (data && data.slip) setAdvice(data.slip.advice);
      })
      .catch(() => {});
    fetchHistory();
  }, [user.userId]);

  const fetchHistory = async () => {
    try {
      const res = await fetch(`http://localhost:5000/api/mood/user/${user.userId}`);
      const data = await res.json();
      setHistory(data);
    } catch (err) { 
      console.error(err); 
    }
  };

  const handleAddTodo = (e) => {
    e.preventDefault();
    if (!newTodo.trim()) return;
    setTodos([...todos, { text: newTodo, completed: false }]);
    setNewTodo('');
  };

  const handleSaveDay = async () => {
    if (!mood) return alert('Будь ласка, обери свій настрій перед збереженням!');
    try {
      const res = await fetch('http://localhost:5000/api/mood/save', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ userId: user.userId, date: todayDate, mood, notes, todos, water: waterCups }),
      });
      if (res.ok) {
        alert('Твій день збережено!');
        fetchHistory();
      }
    } catch (err) { 
      console.error(err); 
    }
  };

  const calculateStats = () => {
    if (history.length === 0) return { happy: 0, okay: 0, sad: 0, angry: 0 };
    const counts = { happy: 0, okay: 0, sad: 0, angry: 0 };
    history.forEach(item => { 
      if (counts[item.mood] !== undefined) counts[item.mood]++; 
    });
    const total = history.length;
    return {
      happy: Math.round((counts.happy / total) * 100),
      okay: Math.round((counts.okay / total) * 100),
      sad: Math.round((counts.sad / total) * 100),
      angry: Math.round((counts.angry / total) * 100),
    };
  };

  const stats = calculateStats();

  const formatTime = (isoString) => {
    if (!isoString) return '';
    const dateObj = new Date(isoString);
    const hours = String(dateObj.getHours()).padStart(2, '0');
    const minutes = String(dateObj.getMinutes()).padStart(2, '0');
    return `${hours}:${minutes}`;
  };

  const handleChangePassword = async (e) => {
    e.preventDefault();
    setPassMessage({ text: '', isError: false });
    try {
      const response = await fetch('http://localhost:5000/api/auth/change-password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ userId: user.userId, oldPassword, newPassword }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.message || 'Помилка');
      
      setPassMessage({ text: data.message, isError: false });
      setOldPassword('');
      setNewPassword('');
      setTimeout(() => setShowPasswordForm(false), 2000);
    } catch (err) { 
      setPassMessage({ text: err.message, isError: true }); 
    }
  };

  const themeTextColor = 
    currentTheme === 'theme-forest' ? 'text-[#2D3E33]' : 
    currentTheme === 'theme-lavender' ? 'text-[#382D4A]' : 
    'text-cozy-brown';

  return (
    <div className={`space-y-5 w-full transition-colors duration-300 ${themeTextColor}`}>
      
      {}
      <div className="flex justify-between items-center border-b border-dashed border-current/20 pb-2">
        <span className="text-[10px] font-bold uppercase tracking-wider opacity-60">Тема додатку:</span>
        <div className="flex gap-1.5">
          <button onClick={() => setCurrentTheme('theme-cream')} className="w-4 h-4 rounded-full bg-[#F7F4EB] border border-cozy-brown cursor-pointer" title="Крем" />
          <button onClick={() => setCurrentTheme('theme-forest')} className="w-4 h-4 rounded-full bg-[#E8EFE9] border border-cozy-brown cursor-pointer" title="Ліс" />
          <button onClick={() => setCurrentTheme('theme-lavender')} className="w-4 h-4 rounded-full bg-[#EFEBF7] border border-cozy-brown cursor-pointer" title="Лаванда" />
        </div>
      </div>

      {}
      <div className="flex bg-bg-cream/50 rounded-2xl p-1 border border-current/20">
        <button onClick={() => setActiveTab('today')} className={`flex-1 py-1.5 text-xs font-bold rounded-xl transition-all cursor-pointer ${activeTab === 'today' ? 'bg-mood-happy border border-cozy-brown shadow-sm text-cozy-brown' : 'opacity-60'}`}>Сьогодні</button>
        <button onClick={() => setActiveTab('history')} className={`flex-1 py-1.5 text-xs font-bold rounded-xl transition-all cursor-pointer ${activeTab === 'history' ? 'bg-mood-happy border border-cozy-brown shadow-sm text-cozy-brown' : 'opacity-60'}`}>Історія й Аналітика</button>
      </div>

      {activeTab === 'today' ? (
        <div className="space-y-5">
          {}
          <div>
            <h3 className="text-[10px] font-bold uppercase tracking-widest text-center mb-2.5 opacity-70">Як твій настрій?</h3>
            <div className="grid grid-cols-4 gap-2">
              {[{id:'happy',e:'🌞'}, {id:'okay',e:'☁️'}, {id:'sad',e:'❤️'}, {id:'angry',e:'⭐'}].map(item => (
                <button key={item.id} onClick={() => setMood(item.id)} className={`p-2 rounded-xl border-2 border-cozy-brown transition-all cursor-pointer flex flex-col items-center ${mood === item.id ? 'bg-mood-happy scale-105 text-cozy-brown' : 'bg-bg-cream/40 shadow-[2px_2px_0px_0px_rgba(74,55,40,1)]'}`}>
                  <span className="text-xl">{item.e}</span>
                  <span className="text-[9px] font-bold mt-1 uppercase text-cozy-brown">{item.id}</span>
                </button>
              ))}
            </div>
          </div>
          
          {}
          <div className="bg-bg-cream/30 border border-current/20 p-3 rounded-2xl text-center">
            <span className="text-[10px] font-bold block uppercase tracking-wider opacity-70 mb-2">Трекер води (Баланс)</span>
            <div className="flex justify-center gap-2">
              {[1, 2, 3, 4, 5].map(num => (
                <button 
                  key={num} 
                  onClick={() => setWaterCups(num === waterCups ? num - 1 : num)} 
                  className="text-xl transition-transform active:scale-125 cursor-pointer"
                >
                  {num <= waterCups ? '☕' : '🫙'}
                </button>
              ))}
            </div>
            <p className="text-[10px] mt-1.5 opacity-60">Випито чашок: {waterCups} з 5</p>
          </div>

          {}
          <div className="space-y-4">
            <div>
              <label className="block text-[10px] font-bold mb-1 uppercase tracking-wider opacity-70">Нотатки дня</label>
              <textarea value={notes} onChange={e => setNotes(e.target.value)} placeholder="Що цікавого сталося сьогодні..." className="w-full bg-bg-cream border-2 border-cozy-brown rounded-xl p-3 text-xs focus:outline-none focus:border-mood-happy text-cozy-brown" rows="2" />
            </div>

            <div>
              <label className="block text-[10px] font-bold mb-1 uppercase tracking-wider opacity-70">Цілі на день</label>
              <form onSubmit={handleAddTodo} className="flex gap-2 mb-2">
                <input type="text" value={newTodo} onChange={e => setNewTodo(e.target.value)} placeholder="Нова ціль..." className="flex-1 bg-bg-cream border-2 border-cozy-brown rounded-xl px-3 py-1 text-xs focus:outline-none focus:border-mood-happy text-cozy-brown" />
                <button type="submit" className="bg-mood-happy border-2 border-cozy-brown px-3 rounded-xl text-xs font-bold shadow-[2px_2px_0px_0px_rgba(74,55,40,1)] text-cozy-brown cursor-pointer">+</button>
              </form>
              <div className="space-y-1 max-h-24 overflow-y-auto">
                {todos.map((todo, idx) => (
                  <div key={idx} onClick={() => { const u = [...todos]; u[idx].completed = !u[idx].completed; setTodos(u); }} className="flex items-center gap-2 bg-bg-cream/40 border border-current/20 p-2 rounded-lg cursor-pointer text-xs">
                    <input type="checkbox" checked={todo.completed} readOnly className="accent-cozy-brown rounded" />
                    <span className={todo.completed ? 'line-through opacity-50' : ''}>{todo.text}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
          
          <button onClick={handleSaveDay} className="w-full bg-mood-happy border-2 border-cozy-brown font-bold py-2.5 rounded-xl text-xs shadow-[3px_3px_0px_0px_rgba(74,55,40,1)] text-cozy-brown active:shadow-none cursor-pointer">Зберегти мій день</button>

          <div className="p-3 bg-bg-cream/50 rounded-xl border border-current/20 text-center shadow-inner mt-2">
            <span className="text-[10px] font-bold block uppercase tracking-wider opacity-60 mb-1">Порада дня</span>
            <p className="text-xs italic opacity-90">"{advice}"</p>
          </div>
        </div>
      ) : (
       
        <div className="space-y-4 max-h-[420px] overflow-y-auto pr-1">
          <div className="bg-white/40 border-2 border-current p-3 rounded-2xl space-y-2">
            <h4 className="text-[10px] font-bold uppercase tracking-wider text-center opacity-70">Статистика емоцій (%)</h4>
            <div className="space-y-1.5 text-xs">
              <div className="flex items-center gap-2">
                <span className="w-6">🌞</span>
                <div className="flex-1 bg-bg-cream rounded-full h-3 overflow-hidden border border-current/20">
                  <div className="bg-mood-happy h-full transition-all duration-500" style={{ width: `${stats.happy}%` }} />
                </div>
                <span className="w-8 text-right font-bold">{stats.happy}%</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-6">☁️</span>
                <div className="flex-1 bg-bg-cream rounded-full h-3 overflow-hidden border border-current/20">
                  <div className="bg-mood-okay h-full transition-all duration-500" style={{ width: `${stats.okay}%` }} />
                </div>
                <span className="w-8 text-right font-bold">{stats.okay}%</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-6">❤️</span>
                <div className="flex-1 bg-bg-cream rounded-full h-3 overflow-hidden border border-current/20">
                  <div className="bg-mood-sad h-full transition-all duration-500" style={{ width: `${stats.sad}%` }} />
                </div>
                <span className="w-8 text-right font-bold">{stats.sad}%</span>
              </div>
            </div>
          </div>

          <h4 className="text-[10px] font-bold uppercase tracking-wider text-center opacity-70">Історія щоденника</h4>
          {history.map((entry, idx) => (
            <div key={idx} className="bg-white/50 border border-current/40 p-3 rounded-xl">
              <div className="flex justify-between items-center mb-1.5 border-b border-dashed border-current/10 pb-1 text-xs">
                <span className="font-bold opacity-60">{entry.date} {entry.createdAt && `о ${formatTime(entry.createdAt)}`}</span>
                <div className="flex items-center gap-2">
                  {entry.water > 0 && <span className="text-[11px]">☕ ×{entry.water}</span>}
                  <span>{entry.mood === 'happy' ? '🌞' : entry.mood === 'okay' ? '☁️' : entry.mood === 'sad' ? '❤️' : '⭐'}</span>
                </div>
              </div>
              {entry.notes && <p className="text-xs italic opacity-80">"{entry.notes}"</p>}
            </div>
          ))}
        </div>
      )}
      
      {}
      <div className="border-t border-dashed border-current/20 pt-3 flex flex-col items-center gap-2">
        <button 
          type="button"
          onClick={() => {
            setShowPasswordForm(!showPasswordForm);
            setPassMessage({ text: '', isError: false });
          }} 
          className="text-[10px] opacity-60 underline hover:opacity-100 cursor-pointer block py-1"
        >
          {showPasswordForm ? 'Сховати налаштування' : 'Змінити пароль'}
        </button>
        
        {showPasswordForm && (
          <form onSubmit={handleChangePassword} className="w-full bg-bg-cream/30 border border-cozy-brown/30 p-2 rounded-xl space-y-1.5 animate-in fade-in duration-200">
            {passMessage.text && (
              <p className={`text-[10px] text-center font-bold ${passMessage.isError ? 'text-mood-sad' : 'text-cozy-brown'}`}>{passMessage.text}</p>
            )}
            <input type="password" required placeholder="Старий пароль" value={oldPassword} onChange={e => setOldPassword(e.target.value)} className="w-full bg-bg-cream border border-cozy-brown/30 rounded-lg px-2 py-1 text-xs text-cozy-brown focus:outline-none" />
            <input type="password" required placeholder="Новий пароль" value={newPassword} onChange={e => setNewPassword(e.target.value)} className="w-full bg-bg-cream border border-cozy-brown/30 rounded-lg px-2 py-1 text-xs text-cozy-brown focus:outline-none" />
            <button type="submit" className="w-full bg-cozy-brown text-bg-cream text-[10px] py-1 rounded-lg font-bold cursor-pointer">Оновити</button>
          </form>
        )}
        <button onClick={onLogout} className="text-[11px] bg-mood-okay/20 border border-current/40 px-3 py-0.5 rounded-lg font-bold cursor-pointer mt-1">Вийти</button>
      </div>

    </div>
  );
}

export default Dashboard;