import React, { useState } from 'react';
import { supabase } from '../supabaseClient';
import { Crown, KeyRound, Mail, ArrowRight, ShieldAlert, Sparkles, Loader } from 'lucide-react';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isSignUp, setIsSignUp] = useState(false);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState({ type: '', text: '' });

  const handleAuth = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage({ type: '', text: '' });

    try {
      if (isSignUp) {
        // Sign Up flow
        const { data, error } = await supabase.auth.signUp({
          email,
          password,
        });
        if (error) throw error;
        
        setMessage({
          type: 'success',
          text: 'Account created! Please check your email inbox to verify your account, then log in.'
        });
      } else {
        // Sign In flow
        const { error } = await supabase.auth.signInWithPassword({
          email,
          password,
        });
        if (error) throw error;
        // The AppStateProvider's auth change listener will pick this up automatically!
      }
    } catch (error) {
      setMessage({ type: 'error', text: error.message || 'Authentication failed. Please try again.' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '20px',
      position: 'relative',
      overflow: 'hidden'
    }}>
      {/* Background ambient glowing spheres */}
      <div className="bg-glow-container" style={{ opacity: 0.25 }}>
        <div className="bg-glow-1"></div>
        <div className="bg-glow-2"></div>
      </div>

      <div className="glass-panel animate-slide-up" style={{
        maxWidth: '420px',
        width: '100%',
        padding: '40px 30px',
        boxShadow: 'var(--shadow-hover)',
        border: '1px solid var(--border-glow)'
      }}>
        {/* Brand Logo Header */}
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', marginBottom: '32px', textAlign: 'center' }}>
          <div style={{
            background: 'var(--bg-secondary)',
            width: '60px',
            height: '60px',
            borderRadius: '16px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            marginBottom: '16px',
            border: '1px solid var(--border-light)'
          }}>
            <Crown size={32} style={{ color: 'var(--accent)' }} />
          </div>
          <h1 style={{ fontSize: '1.6rem', fontWeight: 800, letterSpacing: '1px', margin: 0, color: 'var(--text-primary)' }}>
            SAKSHI OS
          </h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', marginTop: '6px' }}>
            {isSignUp ? 'Initialize a new secure operator profile' : 'Authenticate to unlock personal control centre'}
          </p>
        </div>

        {/* Message Banner */}
        {message.text && (
          <div 
            className="glass-panel" 
            style={{
              background: message.type === 'error' ? 'rgba(231, 111, 111, 0.12)' : 'rgba(125, 190, 122, 0.12)',
              borderColor: message.type === 'error' ? 'var(--accent-red)' : 'var(--accent-green)',
              color: message.type === 'error' ? 'var(--accent-red)' : 'var(--accent-green)',
              padding: '12px 16px',
              borderRadius: '12px',
              fontSize: '0.85rem',
              fontWeight: 600,
              display: 'flex',
              alignItems: 'flex-start',
              gap: '10px',
              marginBottom: '20px'
            }}
          >
            {message.type === 'error' ? <ShieldAlert size={18} style={{ flexShrink: 0 }} /> : <Sparkles size={18} style={{ flexShrink: 0 }} />}
            <span>{message.text}</span>
          </div>
        )}

        {/* Auth Tabs */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          background: 'var(--bg-secondary)',
          padding: '4px',
          borderRadius: '9999px',
          border: '1px solid var(--border-light)',
          marginBottom: '24px'
        }}>
          <button
            type="button"
            onClick={() => { setIsSignUp(false); setMessage({ type: '', text: '' }); }}
            style={{
              padding: '10px 0',
              borderRadius: '9999px',
              border: 'none',
              background: !isSignUp ? 'var(--bg-card)' : 'transparent',
              color: !isSignUp ? 'var(--accent)' : 'var(--text-secondary)',
              fontWeight: 600,
              fontSize: '0.85rem',
              cursor: 'pointer',
              transition: 'var(--transition-smooth)'
            }}
          >
            Sign In
          </button>
          <button
            type="button"
            onClick={() => { setIsSignUp(true); setMessage({ type: '', text: '' }); }}
            style={{
              padding: '10px 0',
              borderRadius: '9999px',
              border: 'none',
              background: isSignUp ? 'var(--bg-card)' : 'transparent',
              color: isSignUp ? 'var(--accent)' : 'var(--text-secondary)',
              fontWeight: 600,
              fontSize: '0.85rem',
              cursor: 'pointer',
              transition: 'var(--transition-smooth)'
            }}
          >
            Sign Up
          </button>
        </div>

        {/* Form Fields */}
        <form onSubmit={handleAuth} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <div>
            <label style={{ display: 'block', fontSize: '0.78rem', color: 'var(--text-secondary)', marginBottom: '6px', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.5px' }}>
              System Email
            </label>
            <div style={{ position: 'relative' }}>
              <input
                type="email"
                placeholder="operator@sakshi-os.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="glass-input"
                style={{ paddingLeft: '44px' }}
                required
              />
              <Mail size={18} style={{
                position: 'absolute',
                left: '16px',
                top: '50%',
                transform: 'translateY(-50%)',
                color: 'var(--text-secondary)',
                opacity: 0.7
              }} />
            </div>
          </div>

          <div>
            <label style={{ display: 'block', fontSize: '0.78rem', color: 'var(--text-secondary)', marginBottom: '6px', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.5px' }}>
              Security Key (Password)
            </label>
            <div style={{ position: 'relative' }}>
              <input
                type="password"
                placeholder="••••••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="glass-input"
                style={{ paddingLeft: '44px' }}
                minLength={6}
                required
              />
              <KeyRound size={18} style={{
                position: 'absolute',
                left: '16px',
                top: '50%',
                transform: 'translateY(-50%)',
                color: 'var(--text-secondary)',
                opacity: 0.7
              }} />
            </div>
          </div>

          {/* Submit Button */}
          <button 
            type="submit" 
            className="glass-button" 
            style={{ 
              width: '100%', 
              justifyContent: 'center', 
              padding: '12px 0',
              marginTop: '10px'
            }}
            disabled={loading}
          >
            {loading ? (
              <span style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Loader className="animate-spin" size={18} /> Validating...
              </span>
            ) : (
              <span style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                {isSignUp ? 'Create System Account' : 'Unlock Operator Panel'} <ArrowRight size={18} />
              </span>
            )}
          </button>
        </form>
      </div>
    </div>
  );
};

export default Login;
