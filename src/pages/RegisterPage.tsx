import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { motion } from 'framer-motion';
import { User, Mail, Lock, ArrowRight } from 'lucide-react';
import '../styles/global.css';

const RegisterPage: React.FC = () => {
    const [username, setUsername] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const { register } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        const success = await register(username, email, password);
        if (success) {
            navigate('/login');
        } else {
            setError('該電子郵件已被註冊');
        }
    };

    return (
        <div className="auth-container">
            <motion.div
                className="glass-card auth-card"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4 }}
            >
                <div className="auth-header">
                    <h2 className="logo">EngVerse</h2>
                    <h1>建立新帳號</h1>
                    <p>開啟您的英語學習之旅</p>
                </div>

                <form onSubmit={handleSubmit} className="auth-form">
                    {error && <div className="error-msg">{error}</div>}

                    <div className="input-group">
                        <User className="input-icon" size={18} />
                        <input
                            type="text"
                            placeholder="使用者名稱"
                            value={username}
                            onChange={(e) => setUsername(e.target.value)}
                            required
                        />
                    </div>

                    <div className="input-group">
                        <Mail className="input-icon" size={18} />
                        <input
                            type="email"
                            placeholder="電子郵件"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                        />
                    </div>

                    <div className="input-group">
                        <Lock className="input-icon" size={18} />
                        <input
                            type="password"
                            placeholder="密碼"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                        />
                    </div>

                    <button type="submit" className="btn btn-primary auth-submit">
                        註冊帳號 <ArrowRight size={18} />
                    </button>
                </form>

                <div className="auth-footer">
                    <p>已經有帳號了？ <Link to="/login">立即登入</Link></p>
                </div>
            </motion.div>

            <style>{`
        /* Reuse styles from LoginPage */
        .auth-container {
          min-height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
          background: radial-gradient(circle at top left, #1e1b4b, #0f172a);
          padding: 20px;
        }

        .auth-card {
          width: 100%;
          max-width: 420px;
          padding: 40px;
        }

        .auth-header {
          text-align: center;
          margin-bottom: 32px;
        }

        .auth-header h1 {
          font-size: 1.75rem;
          margin: 12px 0 8px;
        }

        .auth-header p {
          color: var(--text-muted);
        }

        .auth-form {
          display: flex;
          flex-direction: column;
          gap: 16px;
        }

        .error-msg {
          background: rgba(239, 68, 68, 0.1);
          color: #ef4444;
          padding: 10px;
          border-radius: 8px;
          font-size: 0.85rem;
          text-align: center;
        }

        .input-group {
          position: relative;
        }

        .input-icon {
          position: absolute;
          left: 12px;
          top: 50%;
          transform: translateY(-50%);
          color: var(--text-muted);
        }

        .input-group input {
          width: 100%;
          padding: 12px 12px 12px 40px;
          background: rgba(255, 255, 255, 0.05);
          border: 1px solid var(--border);
          border-radius: 10px;
          color: var(--text);
          outline: none;
          transition: border-color 0.2s;
        }

        .input-group input:focus {
          border-color: var(--primary);
        }

        .auth-submit {
          margin-top: 8px;
          padding: 14px;
          justify-content: center;
        }

        .auth-footer {
          margin-top: 24px;
          text-align: center;
          font-size: 0.9rem;
          color: var(--text-muted);
        }

        .auth-footer a {
          color: var(--primary);
          text-decoration: none;
          font-weight: 600;
        }
      `}</style>
        </div>
    );
};

export default RegisterPage;
