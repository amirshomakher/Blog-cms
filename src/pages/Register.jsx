import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';


function Register() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const { signup } = useAuth();
    const navigate = useNavigate();


    const handleSubmit = async (e) => {
        e.preventDefault();

        if (password !== confirmPassword) {
            return setError('تکرار پسوورد یکی نیسیت')
        }

        try {
            setError('');
            setLoading(true);
            await signup(email, password);
            navigate('/dashboard');
        } catch (error) {
            setError('خطا در ثبت‌نام: ' + error.message);
        }

        setLoading(false);
    }
    return (
        <div className="form-container">
            <h2>ثبت‌نام کاربر جدید</h2>
            {error && <div style={{ color: 'red', marginBottom: '1rem' }}>{error}</div>}

            <form onSubmit={handleSubmit}>
                <input
                    type="email"
                    placeholder="ایمیل"
                    className="form-input"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                />

                <input
                    type="password"
                    placeholder="رمز عبور"
                    className="form-input"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                />

                <input
                    type="password"
                    placeholder="تکرار رمز عبور"
                    className="form-input"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    required
                />

                <button
                    type="submit"
                    className="btn-accent"
                    disabled={loading}
                >
                    {loading ? 'در حال ثبت‌نام...' : 'ثبت‌نام'}
                </button>
            </form>

            <div style={{ textAlign: 'center', marginTop: '1rem' }}>
                <Link to="/login" style={{ color: '#64FFDA' }}>
                    قبلاً ثبت‌نام کرده‌اید؟ وارد شوید
                </Link>
            </div>
        </div>
        
    )
}

export default Register