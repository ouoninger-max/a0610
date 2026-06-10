import React from 'react';
import { NavLink } from 'react-router-dom';
import { Home, BookOpen, GraduationCap, Settings, LogOut, Menu } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import '../styles/global.css';

const Sidebar: React.FC<{ isOpen: boolean; toggle: () => void }> = ({ isOpen, toggle }) => {
    const { logout } = useAuth();

    const navItems = [
        { icon: <Home size={20} />, label: '主頁', path: '/dashboard' },
        { icon: <BookOpen size={20} />, label: '我的課程', path: '/courses' },
        { icon: <GraduationCap size={20} />, label: '學習進度', path: '/progress' },
        { icon: <Settings size={20} />, label: '設定', path: '/settings' },
    ];

    return (
        <aside className={`glass sidebar ${isOpen ? 'open' : ''}`}>
            <div className="sidebar-header">
                <h2 className="logo">EngVerse</h2>
                <button className="mobile-toggle" onClick={toggle}><Menu /></button>
            </div>

            <nav className="sidebar-nav">
                {navItems.map((item, index) => (
                    <NavLink
                        key={index}
                        to={item.path}
                        className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
                    >
                        {item.icon}
                        <span>{item.label}</span>
                    </NavLink>
                ))}
            </nav>

            <div className="sidebar-footer">
                <button onClick={logout} className="logout-btn">
                    <LogOut size={20} />
                    <span>登出</span>
                </button>
            </div>

            <style>{`
        .sidebar {
          width: 260px;
          height: 100vh;
          position: fixed;
          left: 0;
          top: 0;
          display: flex;
          flex-direction: column;
          padding: 24px;
          z-index: 1000;
          transition: transform 0.3s cubic-bezier(0.4, 0, 0.2, 1);
        }

        .sidebar-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 40px;
        }

        .logo {
          font-size: 1.5rem;
          font-weight: 800;
          background: linear-gradient(135deg, var(--primary), var(--secondary));
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }

        .sidebar-nav {
          flex: 1;
          display: flex;
          flex-direction: column;
          gap: 8px;
        }

        .nav-link {
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 12px 16px;
          border-radius: 12px;
          color: var(--text-muted);
          text-decoration: none;
          transition: all 0.2s ease;
        }

        .nav-link:hover, .nav-link.active {
          color: var(--text);
          background: rgba(99, 102, 241, 0.15);
          box-shadow: inset 0 0 0 1px rgba(255, 255, 255, 0.1);
        }

        .nav-link.active {
          background: var(--primary);
          color: white;
        }

        .sidebar-footer {
          margin-top: auto;
          padding-top: 20px;
          border-top: 1px solid var(--border);
        }

        .logout-btn {
          width: 100%;
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 12px 16px;
          background: transparent;
          border: none;
          color: #ef4444;
          cursor: pointer;
          border-radius: 12px;
          transition: background 0.2s;
        }

        .logout-btn:hover {
          background: rgba(239, 68, 68, 0.1);
        }

        .mobile-toggle {
          display: none;
          background: transparent;
          border: none;
          color: var(--text);
          cursor: pointer;
        }

        @media (max-width: 1024px) {
          .sidebar {
            transform: translateX(-100%);
          }
          .sidebar.open {
            transform: translateX(0);
          }
          .mobile-toggle {
            display: block;
          }
        }
      `}</style>
        </aside>
    );
};

export default Sidebar;
