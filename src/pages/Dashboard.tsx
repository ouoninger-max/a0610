import React from 'react';
import MainLayout from '../layouts/MainLayout';
import CourseCard from '../components/CourseCard';
import { useAuth } from '../context/AuthContext';
import { motion } from 'framer-motion';
import '../styles/global.css';

const Dashboard: React.FC = () => {
    const { user } = useAuth();

    const enrolledCourses = [
        { title: '商業美語溝通技巧', category: '商務英語', progress: 65, lessons: 12, duration: '4h 30m' },
        { title: '多益高分衝刺班', category: '考試準備', progress: 30, lessons: 24, duration: '12h 00m' },
        { title: '日常會話金句 100', category: '生活英語', progress: 85, lessons: 8, duration: '2h 15m' },
    ];

    return (
        <MainLayout>
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
            >
                <header className="dashboard-header">
                    <div className="welcome-text">
                        <h1>歡迎回來，{user?.username}! 👋</h1>
                        <p>今天也是學習的好日子。你目前有 3 門進行中的課程。</p>
                    </div>
                    <div className="stats-grid">
                        <div className="glass-card stat-card">
                            <span className="stat-value">12</span>
                            <span className="stat-label">已完成課時</span>
                        </div>
                        <div className="glass-card stat-card">
                            <span className="stat-value">85%</span>
                            <span className="stat-label">平均正確率</span>
                        </div>
                    </div>
                </header>

                <section className="courses-section">
                    <div className="section-header">
                        <h2>繼續學習</h2>
                        <button className="btn-outline">查看全部</button>
                    </div>
                    <div className="courses-grid">
                        {enrolledCourses.map((course, idx) => (
                            <CourseCard key={idx} {...course} image="" />
                        ))}
                    </div>
                </section>

                <style>{`
          .dashboard-header {
            display: flex;
            justify-content: space-between;
            align-items: flex-end;
            margin-bottom: 40px;
            flex-wrap: wrap;
            gap: 24px;
          }

          .welcome-text h1 {
            font-size: 2rem;
            margin-bottom: 8px;
          }

          .welcome-text p {
            color: var(--text-muted);
          }

          .stats-grid {
            display: flex;
            gap: 16px;
          }

          .stat-card {
            padding: 16px 24px;
            text-align: center;
            min-width: 140px;
          }

          .stat-value {
            display: block;
            font-size: 1.5rem;
            font-weight: 800;
            color: var(--primary);
          }

          .stat-label {
            font-size: 0.8rem;
            color: var(--text-muted);
          }

          .courses-section {
            margin-top: 40px;
          }

          .section-header {
            display: flex;
            justify-content: space-between;
            align-items: center;
            margin-bottom: 24px;
          }

          .courses-grid {
            display: grid;
            grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
            gap: 24px;
          }

          @media (max-width: 768px) {
            .dashboard-header {
              flex-direction: column;
              align-items: flex-start;
            }
            .stats-grid {
              width: 100%;
            }
            .stat-card {
              flex: 1;
            }
          }
        `}</style>
            </motion.div>
        </MainLayout>
    );
};

export default Dashboard;
