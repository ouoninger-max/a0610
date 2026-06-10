import React from 'react';
import { Search, Bell, User as UserIcon, Menu } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import '../styles/global.css';

const Navbar: React.FC<{ onMenuClick: () => void }> = ({ onMenuClick }) => {
    const { user } = useAuth();

    return (
        <nav className="glass navbar">
            <div className="nav-left">
                <button className="menu-btn" onClick={onMenuClick}>
                    <Menu size={24} />
                </button>
                <div className="search-bar">
                    <Search size={18} className="search-icon" />
                    <input type="text" placeholder="搜尋課程..." />
                </div>
            </div>

            <div className="nav-right">
                <button className="nav-icon-btn">
                    <Bell size={20} />
                    <span className="badge"></span>
                </button>
                <div className="user-profile">
                    <div className="user-info">
                        <p className="username">{user?.username || '使用者'}</p>
                        <p className="user-role">學習者</p>
                    </div>
                    <div className="avatar">
                        <UserIcon size={20} />
                    </div>
                </div>
            </div>

            <style>{`
        .navbar {
          height: 70px;
          width: calc(100% - 260px);
          position: fixed;
          top: 0;
          right: 0;
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 0 32px;
          z-index: 900;
          border-bottom: 1px solid var(--border);
        }

        .nav-left {
          display: flex;
          align-items: center;
          gap: 20px;
          flex: 1;
        }

        .menu-btn {
          display: none;
          background: transparent;
          border: none;
          color: var(--text);
          cursor: pointer;
        }

        .search-bar {
          position: relative;
          width: 100%;
          max-width: 400px;
        }

        .search-icon {
          position: absolute;
          left: 12px;
          top: 50%;
          transform: translateY(-50%);
          color: var(--text-muted);
        }

        .search-bar input {
          width: 100%;
          padding: 10px 10px 10px 40px;
          background: rgba(255, 255, 255, 0.05);
          border: 1px solid var(--border);
          border-radius: 10px;
          color: var(--text);
          outline: none;
          transition: border-color 0.2s;
        }

        .search-bar input:focus {
          border-color: var(--primary);
        }

        .nav-right {
          display: flex;
          align-items: center;
          gap: 24px;
        }

        .nav-icon-btn {
          background: transparent;
          border: none;
          color: var(--text-muted);
          cursor: pointer;
          position: relative;
          transition: color 0.2s;
        }

        .nav-icon-btn:hover {
          color: var(--text);
        }

        .badge {
          position: absolute;
          top: -2px;
          right: -2px;
          width: 8px;
          height: 8px;
          background: var(--secondary);
          border-radius: 50%;
        }

        .user-profile {
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .user-info {
          text-align: right;
        }

        .username {
          font-weight: 600;
          font-size: 0.9rem;
        }

        .user-role {
          font-size: 0.75rem;
          color: var(--text-muted);
        }

        .avatar {
          width: 36px;
          height: 36px;
          border-radius: 50%;
          background: var(--primary);
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
        }

        @media (max-width: 1024px) {
          .navbar {
            width: 100%;
            padding: 0 20px;
          }
          .menu-btn {
            display: block;
          }
        }
      `}</style>
        </nav>
    );
};

export default Navbar;
