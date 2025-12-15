import React, { useState } from 'react';
import styles from './Login.module.css';
import { useNavigate } from 'react-router-dom';
import { Lock, User, ArrowRight } from 'lucide-react';

const Login = () => {
    const navigate = useNavigate();
    const [id, setId] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [isLoading, setIsLoading] = useState(false);

    const handleLogin = (e) => {
        e.preventDefault();
        setError('');
        setIsLoading(true);

        // Simple, human-readable conditional flow
        if (!id.trim() || !password.trim()) {
            setError('Please enter your User ID and Password.');
            setIsLoading(false);
            return;
        }

        if (id === '1507160' && password === '11112222') {
            // Admin credentials
            navigate('/admin');
            return;
        }

        // Any other non-empty credentials go to student area
        navigate('/student');
    };

    return (
        <div className={styles.page}>
            <div className={styles.card}>
                <div className={styles.hero}>
                    <h1 className={styles.heroTitle}>AssetManager</h1>
                    <p className={styles.heroSubtitle}>Department Asset & Equipment System</p>
                </div>

                <div className={styles.form}>
                    {error && (
                        <div role="alert" aria-live="assertive" style={{ marginBottom: '1rem', padding: '0.75rem', background: '#fef2f2', color: '#b91c1c', fontSize: '0.875rem', borderRadius: '0.5rem', border: '1px solid #fee2e2' }}>
                            {error}
                        </div>
                    )}

                    <form onSubmit={handleLogin} className={styles.formSpace}>
                        <div>
                            <label className={styles.label}>User ID</label>
                            <div className={styles.relative}>
                                <div className={styles.iconWrapper} aria-hidden>
                                    <User size={20} className={styles.icon} />
                                </div>
                                <input
                                    type="text"
                                    value={id}
                                    onChange={(e) => setId(e.target.value)}
                                    className={styles.input}
                                    placeholder="User ID"
                                    required
                                    disabled={isLoading}
                                />
                            </div>
                        </div>

                        <div>
                            <label className={styles.label}>Password</label>
                            <div className={styles.relative}>
                                <div className={styles.iconWrapper} aria-hidden>
                                    <Lock size={20} className={styles.icon} />
                                </div>
                                <input
                                    type="password"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    className={styles.input}
                                    placeholder="••••••••"
                                    required
                                    disabled={isLoading}
                                />
                            </div>
                        </div>

                        <button type="submit" className={styles.btnPrimary} disabled={isLoading}>
                            <span>{isLoading ? 'Signing in…' : 'Sign In'}</span>
                            <ArrowRight size={20} />
                        </button>
                    </form>

                    <div style={{ marginTop: '1.5rem', textAlign: 'center' }}>
                        <a href="#" className={styles.forgotLink}>Forgot your password?</a>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Login;
