import React, { useState } from 'react';
import Sidebar from '../components/Sidebar';
import Navbar from '../components/Navbar';
import '../styles/global.css';

const MainLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);

    const toggleSidebar = () => setIsSidebarOpen(!isSidebarOpen);

    return (
        <div className="main-layout">
            <Sidebar isOpen={isSidebarOpen} toggle={toggleSidebar} />
            <div className="layout-content">
                <Navbar onMenuClick={toggleSidebar} />
                <main className="content-area">
                    {children}
                </main>
            </div>

            {isSidebarOpen && (
                <div className="overlay" onClick={toggleSidebar}></div>
            )}

            <style>{`
        .main-layout {
          display: flex;
          min-height: 100vh;
        }

        .layout-content {
          flex: 1;
          margin-left: 260px;
          transition: margin 0.3s ease;
        }

        .content-area {
          margin-top: 70px;
          padding: 32px;
          max-width: 1200px;
          margin-left: auto;
          margin-right: auto;
        }

        .overlay {
          position: fixed;
          top: 0;
          left: 0;
          width: 100vw;
          height: 100vh;
          background: rgba(0, 0, 0, 0.5);
          backdrop-filter: blur(4px);
          z-index: 950;
        }

        @media (max-width: 1024px) {
          .layout-content {
            margin-left: 0;
          }
          .content-area {
            padding: 20px;
          }
        }
      `}</style>
        </div>
    );
};

export default MainLayout;
