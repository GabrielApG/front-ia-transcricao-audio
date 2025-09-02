import React from 'react';
import './Header.css';

const Header = ({ user, onLogout, onShowPayment }) => {
  return (
    <header className="header">
      <div className="header-container">
        <div className="header-content">
          <div className="logo-section">
            <div className="logo">
              <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
                <circle cx="16" cy="16" r="16" fill="url(#gradient)" />
                <path d="M12 10v12l8-6-8-6z" fill="white" />
                <defs>
                  <linearGradient id="gradient" x1="0" y1="0" x2="32" y2="32">
                    <stop offset="0%" stopColor="#667eea" />
                    <stop offset="100%" stopColor="#764ba2" />
                  </linearGradient>
                </defs>
              </svg>
            </div>
            <div className="brand-text">
              <h1>AudioTranscribe AI</h1>
              <p>Transcrição inteligente de áudio</p>
            </div>
          </div>

          {user && (
            <div className="user-section">
              <div className="user-info">
                <span className="user-email">{user.email}</span>
                {user.provider && (
                  <span className="user-provider">via {user.provider}</span>
                )}
              </div>
              <div className="user-actions">
                <button
                  className="action-button payment-button"
                  onClick={onShowPayment}
                >
                  💳 Planos
                </button>
                <button
                  className="action-button logout-button"
                  onClick={onLogout}
                >
                  Sair
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;
