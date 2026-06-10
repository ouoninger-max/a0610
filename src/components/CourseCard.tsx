import React from 'react';
import { Play, Clock, BookOpen } from 'lucide-react';
import '../styles/global.css';

interface CourseProps {
    title: string;
    category: string;
    progress: number;
    image: string;
    lessons: number;
    duration: string;
}

const CourseCard: React.FC<CourseProps> = ({ title, category, progress, lessons, duration }) => {
    return (
        <div className="glass-card course-card">
            <div className="card-image-placeholder">
                <Play size={32} className="play-icon" />
            </div>
            <div className="card-content">
                <span className="category-tag">{category}</span>
                <h3 className="course-title">{title}</h3>

                <div className="course-meta">
                    <div className="meta-item">
                        <BookOpen size={14} />
                        <span>{lessons} 堂課</span>
                    </div>
                    <div className="meta-item">
                        <Clock size={14} />
                        <span>{duration}</span>
                    </div>
                </div>

                <div className="progress-container">
                    <div className="progress-header">
                        <span>學習進度</span>
                        <span>{progress}%</span>
                    </div>
                    <div className="progress-bar-bg">
                        <div className="progress-bar-fill" style={{ width: `${progress}%` }}></div>
                    </div>
                </div>

                <button className="btn btn-primary continue-btn">
                    繼續學習
                </button>
            </div>

            <style>{`
        .course-card {
          overflow: hidden;
          display: flex;
          flex-direction: column;
        }

        .card-image-placeholder {
          height: 160px;
          background: linear-gradient(45deg, var(--primary), var(--accent));
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
          position: relative;
        }

        .play-icon {
          background: rgba(255, 255, 255, 0.2);
          padding: 8px;
          border-radius: 50%;
          backdrop-filter: blur(4px);
        }

        .card-content {
          padding: 20px;
          flex: 1;
        }

        .category-tag {
          font-size: 0.7rem;
          background: rgba(99, 102, 241, 0.2);
          color: var(--primary);
          padding: 4px 8px;
          border-radius: 6px;
          text-transform: uppercase;
          font-weight: 700;
          margin-bottom: 12px;
          display: inline-block;
        }

        .course-title {
          font-size: 1.1rem;
          font-weight: 700;
          margin-bottom: 12px;
          color: var(--text);
        }

        .course-meta {
          display: flex;
          gap: 16px;
          margin-bottom: 20px;
          color: var(--text-muted);
          font-size: 0.85rem;
        }

        .meta-item {
          display: flex;
          align-items: center;
          gap: 6px;
        }

        .progress-container {
          margin-bottom: 20px;
        }

        .progress-header {
          display: flex;
          justify-content: space-between;
          font-size: 0.8rem;
          color: var(--text-muted);
          margin-bottom: 6px;
        }

        .progress-bar-bg {
          height: 6px;
          background: rgba(255, 255, 255, 0.1);
          border-radius: 3px;
          overflow: hidden;
        }

        .progress-bar-fill {
          height: 100%;
          background: linear-gradient(90deg, var(--primary), var(--secondary));
          border-radius: 3px;
        }

        .continue-btn {
          width: 100%;
          justify-content: center;
        }
      `}</style>
        </div>
    );
};

export default CourseCard;
