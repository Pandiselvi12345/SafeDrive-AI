import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { MdShield, MdPerson, MdEmail, MdLock, MdVisibility, MdVisibilityOff, MdPhone } from 'react-icons/md';
import { toast } from 'react-toastify';
import '../Login/Login.css';

export default function Register() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', password: '', confirmPassword: '' });
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);
  const { register } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.password) return toast.error('Please fill all fields');
    if (form.password !== form.confirmPassword) return toast.error('Passwords do not match');
    if (form.password.length < 6) return toast.error('Password must be at least 6 characters');
    setLoading(true);
    try {
      await register(form);
      toast.success('Account created successfully!');
      navigate('/dashboard');
    } catch (err) {
      toast.error(err.message || 'Registration failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-card">
      <div className="auth-logo">
        <MdShield className="auth-logo-icon" />
        <div>
          <h1>SafeDrive <span>AI</span></h1>
          <p>Driver Safety Platform</p>
        </div>
      </div>
      <div className="auth-header">
        <h2>Create Account</h2>
        <p>Join SafeDrive AI to monitor driver safety</p>
      </div>
      <form onSubmit={handleSubmit} className="auth-form">
        <div className="form-group">
          <label>Full Name</label>
          <div className="input-wrap">
            <MdPerson className="input-icon" />
            <input type="text" name="name" placeholder="John Doe" value={form.name} onChange={handleChange} />
          </div>
        </div>
        <div className="form-group">
          <label>Email Address</label>
          <div className="input-wrap">
            <MdEmail className="input-icon" />
            <input type="email" name="email" placeholder="admin@safedrive.ai" value={form.email} onChange={handleChange} />
          </div>
        </div>
        <div className="form-group">
          <label>Phone Number</label>
          <div className="input-wrap">
            <MdPhone className="input-icon" />
            <input type="tel" name="phone" placeholder="+91 9876543210" value={form.phone} onChange={handleChange} />
          </div>
        </div>
        <div className="form-group">
          <label>Password</label>
          <div className="input-wrap">
            <MdLock className="input-icon" />
            <input type={showPass ? 'text' : 'password'} name="password" placeholder="Min 6 characters" value={form.password} onChange={handleChange} />
            <button type="button" className="pass-toggle" onClick={() => setShowPass(!showPass)}>
              {showPass ? <MdVisibilityOff /> : <MdVisibility />}
            </button>
          </div>
        </div>
        <div className="form-group">
          <label>Confirm Password</label>
          <div className="input-wrap">
            <MdLock className="input-icon" />
            <input type="password" name="confirmPassword" placeholder="Re-enter password" value={form.confirmPassword} onChange={handleChange} />
          </div>
        </div>
        <button type="submit" className="btn btn-primary auth-submit" disabled={loading}>
          {loading ? 'Creating Account...' : 'Create Account'}
        </button>
      </form>
      <p className="auth-switch">Already have an account? <Link to="/login">Sign In</Link></p>
    </div>
  );
}
