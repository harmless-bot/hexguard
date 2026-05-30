import { useContext } from 'react';
import { NavLink } from 'react-router-dom';
import { AppContext } from '../context/AppContext';
import { Key, LogOut } from 'lucide-react';

const Navbar = () => {
  const { setApiKey, apiProvider } = useContext(AppContext);

  const handleLogout = () => {
    setApiKey('');
  };

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Research', path: '/research' },
    { name: 'Lab', path: '/lab' },
    { name: 'Visualizations', path: '/visualizations' },
  ];

  return (
    <nav className="border-b border-[#00ff88]/30 bg-[#0a0a0a]/80 backdrop-blur-md sticky top-0 z-40">
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-4 flex flex-col md:flex-row justify-between items-center gap-4">
        <div className="flex items-center gap-2">
          <span className="text-[#00ff88] font-bold tracking-widest text-lg">
            {'>'} HEX_INJECT_RESEARCH
          </span>
        </div>

        <div className="flex flex-wrap justify-center items-center gap-6">
          {navLinks.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              className={({ isActive }) => 
                `text-sm font-sans tracking-widest uppercase transition-colors hover:text-[#00d4ff] ${
                  isActive ? 'text-[#00d4ff] border-b-2 border-[#00d4ff]' : 'text-gray-400'
                }`
              }
            >
              [{link.name}]
            </NavLink>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <div className="flex flex-col items-end mr-2">
            <span className="text-[10px] text-gray-400 uppercase tracking-widest leading-none">PROVIDER</span>
            <span className="text-xs text-[#00ff88] uppercase tracking-widest font-bold leading-tight">{apiProvider}</span>
          </div>
          <div className="flex items-center gap-2 px-3 py-1 bg-[#00ff88]/10 border border-[#00ff88]/50 rounded text-xs text-[#00ff88]">
            <Key size={14} />
            <span>SYSTEM ONLINE</span>
          </div>
          <button 
            onClick={handleLogout}
            className="p-1.5 text-gray-400 hover:text-red-500 hover:bg-red-500/10 rounded transition-colors"
            title="Remove API Key"
          >
            <LogOut size={16} />
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
