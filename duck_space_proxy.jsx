import { useState } from 'react';

export default function LandingPage() {
  const [searchQuery, setSearchQuery] = useState('');

  const gameLinks = [
    { name: 'Cool Math Games', url: 'https://www.coolmathgames.com/' },
    { name: 'Pizza Edition', url: 'https://pizza.pizzaedition.one/' },
    { name: 'Kongregate', url: 'https://www.kongregate.com/' },
    { name: 'Miniclip', url: 'https://www.miniclip.com/' },
    { name: 'Armor Games', url: 'https://armorgames.com/' },
    { name: 'Newgrounds', url: 'https://www.newgrounds.com/' },
    { name: 'Poki', url: 'https://poki.com/' },
    { name: 'Addicting Games', url: 'https://www.addictinggames.com/' },
    { name: 'Nitrome', url: 'https://www.nitrome.com/' },
    { name: 'Crazy Games', url: 'https://www.crazygames.com/' }
  ];

  const handleSearch = () => {
    let url = searchQuery.trim();

    if (!/^https?:\/\//i.test(url)) {
      const found = gameLinks.find(game => game.name.toLowerCase().includes(url.toLowerCase()));
      if (found) {
        url = found.url;
      } else {
        alert('Game not found in our proxy database or invalid URL.');
        return;
      }
    }

    const proxyURL = `https://duckspaceproxy.com/?url=${encodeURIComponent(url)}`;
    window.open(proxyURL, '_blank');
  };

  return (
    <div className="min-h-screen bg-black text-white flex flex-col items-center justify-center relative overflow-hidden">
      {/* Background Stars with Motion */}
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <div className="w-full h-full bg-gradient-to-b from-black via-[#0d0d0d] to-black animate-[pulse_8s_ease-in-out_infinite]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,165,0,0.15)_0%,transparent_70%)] animate-[spin_60s_linear_infinite]" />
        <div className="absolute inset-0">
          {[...Array(30)].map((_, i) => (
            <div key={i} className="absolute w-1 h-1 bg-orange-400 rounded-full animate-ping shadow-[0_0_8px_rgba(255,165,0,1)]" style={{ top: `${Math.random() * 100}%`, left: `${Math.random() * 100}%`, animationDuration: `${2 + Math.random() * 4}s` }} />
          ))}
        </div>
        <div className="absolute inset-0">
          {[...Array(120)].map((_, i) => (
            <div key={`star-${i}`} className="absolute w-[2px] h-[2px] bg-white rounded-full opacity-70 shadow-[0_0_6px_rgba(255,255,255,0.9)]" style={{ top: `${Math.random() * 100}%`, left: `${Math.random() * 100}%` }} />
          ))}
        </div>
      </div>

      {/* Header */}
      <header className="w-full max-w-6xl flex justify-between items-center p-6 drop-shadow-[0_0_8px_rgba(255,165,0,0.4)]">
        <h1 className="text-2xl font-bold text-orange-400 drop-shadow-[0_0_12px_rgba(255,165,0,0.8)]">Duck Space Proxy</h1>
        <nav>
          <button onClick={() => document.getElementById('game-list').classList.toggle('hidden')} className="px-4 py-2 bg-orange-500 hover:bg-orange-600 rounded-2xl font-semibold transition">
            Show Game Links
          </button>
        </nav>
      </header>

      {/* Hero Section */}
      <main className="flex flex-col items-center text-center mt-20 px-4">
        <h2 className="text-5xl md:text-6xl font-extrabold text-orange-400 drop-shadow-[0_0_25px_rgba(255,165,0,0.9)]">Browse the Universe Freely</h2>
        <p className="mt-6 text-lg max-w-xl text-gray-300 drop-shadow-[0_0_8px_rgba(255,255,255,0.6)]">Secure, fast, and reliable proxy access to every corner of the digital galaxy.</p>

        {/* Search Bar */}
        <div className="mt-10 w-full max-w-xl flex items-center bg-[#1a1a1a] border border-orange-400 rounded-2xl overflow-hidden shadow-lg shadow-orange-500/40">
          <input type="text" value={searchQuery} onChange={e => setSearchQuery(e.target.value)} placeholder="Enter game name or URL..." className="flex-1 px-4 py-3 bg-transparent text-white placeholder-gray-400 focus:outline-none" />
          <button onClick={handleSearch} className="px-6 py-3 bg-orange-500 hover:bg-orange-600 transition font-semibold text-black">Play</button>
        </div>

        {/* Direct Game Links List */}
        <ul id="game-list" className="mt-10 grid grid-cols-2 md:grid-cols-3 gap-2 hidden max-w-4xl text-left">
          {gameLinks.map((game, idx) => (
            <li key={idx}>
              <a href={game.url} target="_blank" rel="noopener noreferrer" className="text-orange-400 hover:text-orange-300 transition">{game.name}</a>
            </li>
          ))}
        </ul>
      </main>

      {/* Floating Orbs with Motion */}
      <div className="absolute top-1/4 left-10 w-40 h-40 bg-orange-500/20 rounded-full blur-3xl animate-[bounce_6s_infinite] drop-shadow-[0_0_28px_rgba(255,165,0,0.8)]" />
      <div className="absolute bottom-1/3 right-10 w-64 h-64 bg-orange-400/10 rounded-full blur-3xl animate-[bounce_10s_infinite] drop-shadow-[0_0_28px_rgba(255,165,0,0.8)]" />

      {/* Footer */}
      <footer className="mt-32 p-6 text-gray-500 text-sm drop-shadow-[0_0_10px_rgba(255,255,255,0.6)]">© {new Date().getFullYear()} Duck Space Proxy. All rights reserved.</footer>
    </div>
  );
}
