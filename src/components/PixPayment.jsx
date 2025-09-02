import React, { useState, useEffect } from 'react';
import './PixPayment.css';

const PixPayment = ({ plan, billingCycle, onBack, onSuccess }) => {
  // Calcular o preço baseado no ciclo de cobrança
  const getPrice = () => {
    return billingCycle === 'monthly' ? plan.monthly : plan.yearly;
  };

  const getBillingText = () => {
    return billingCycle === 'monthly' ? 'Mensal' : 'Anual';
  };
  const [timeLeft, setTimeLeft] = useState(15 * 60); // 15 minutos em segundos
  const [pixCode, setPixCode] = useState('');
  const [copied, setCopied] = useState(false);
  const [paymentStatus, setPaymentStatus] = useState('pending'); // pending, processing, success

  // Gerar código PIX simulado
  useEffect(() => {
    const generatePixCode = () => {
      const randomCode = Math.random().toString(36).substring(2, 15) +
                        Math.random().toString(36).substring(2, 15) +
                        Math.random().toString(36).substring(2, 15);
      return `00020126580014BR.GOV.BCB.PIX0136${randomCode}5204000053039865802BR5925AudioTranscribe AI Ltda6009SAO PAULO62070503***6304${Math.random().toString(36).substring(2, 6).toUpperCase()}`;
    };

    setPixCode(generatePixCode());
  }, []);

  // Countdown timer
  useEffect(() => {
    if (timeLeft > 0 && paymentStatus === 'pending') {
      const timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
      return () => clearTimeout(timer);
    }
  }, [timeLeft, paymentStatus]);

  // Simular verificação de pagamento
  useEffect(() => {
    if (paymentStatus === 'processing') {
      const timer = setTimeout(() => {
        setPaymentStatus('success');
        setTimeout(() => onSuccess(), 2000);
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [paymentStatus, onSuccess]);

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const copyPixCode = async () => {
    try {
      await navigator.clipboard.writeText(pixCode);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Erro ao copiar código PIX:', err);
    }
  };

  const simulatePayment = () => {
    setPaymentStatus('processing');
  };

  if (paymentStatus === 'success') {
    return (
      <div className="pix-container">
        <div className="pix-card success-card">
          <div className="success-animation">
            <div className="checkmark">
              <svg viewBox="0 0 52 52">
                <circle cx="26" cy="26" r="25" fill="none" className="checkmark-circle"/>
                <path fill="none" d="m14.1 27.2l7.1 7.2 16.7-16.8" className="checkmark-check"/>
              </svg>
            </div>
          </div>
          <h2>Pagamento Confirmado! 🎉</h2>
          <p>Seu plano {plan.name} foi ativado com sucesso.</p>
          <div className="success-details">
            <div className="detail-item">
              <span className="detail-label">Plano:</span>
              <span className="detail-value">{plan.name}</span>
            </div>
            <div className="detail-item">
              <span className="detail-label">Valor:</span>
              <span className="detail-value">R$ {getPrice().toFixed(2)}</span>
            </div>
            <div className="detail-item">
              <span className="detail-label">Método:</span>
              <span className="detail-value">PIX</span>
            </div>
          </div>
          <p className="success-message">
            Você já pode aproveitar todos os recursos do seu plano!
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="pix-container">
      <div className="pix-card">
        <div className="pix-header">
          <button className="back-button" onClick={onBack}>
            ← Voltar
          </button>
          <h1>Pagamento via PIX</h1>
          <p>Escaneie o QR Code ou copie o código PIX</p>
        </div>

        {/* Informações do plano */}
        <div className="plan-summary">
          <h3>Resumo do Pedido</h3>
          <div className="plan-info">
            <div className="plan-details">
              <span className="plan-name">{plan.name}</span>
              <span className="plan-billing">{getBillingText()}</span>
            </div>
            <div className="plan-price">
              <span className="currency">R$</span>
              <span className="amount">{getPrice().toFixed(2)}</span>
            </div>
          </div>
        </div>

        {/* Timer */}
        <div className="timer-section">
          <div className="timer">
            <span className="timer-icon">⏰</span>
            <span className="timer-text">
              Tempo restante: <strong>{formatTime(timeLeft)}</strong>
            </span>
          </div>
          {timeLeft <= 300 && ( // Últimos 5 minutos
            <div className="timer-warning">
              ⚠️ Código expira em breve! Complete o pagamento.
            </div>
          )}
        </div>

        {/* QR Code */}
        <div className="qr-section">
          <div className="qr-code">
            <div className="qr-placeholder">
              {/* QR Code SVG simulado */}
              <svg viewBox="0 0 200 200" className="qr-svg">
                {/* Cantos do QR Code */}
                <rect x="10" y="10" width="30" height="30" fill="#000"/>
                <rect x="160" y="10" width="30" height="30" fill="#000"/>
                <rect x="10" y="160" width="30" height="30" fill="#000"/>

                {/* Padrão interno simulado */}
                {Array.from({length: 15}, (_, i) =>
                  Array.from({length: 15}, (_, j) => {
                    const shouldFill = (i + j) % 3 === 0 || (i * j) % 4 === 0;
                    return shouldFill ? (
                      <rect
                        key={`${i}-${j}`}
                        x={50 + j * 8}
                        y={50 + i * 8}
                        width="6"
                        height="6"
                        fill="#000"
                      />
                    ) : null;
                  })
                ).flat()}
              </svg>
            </div>
            <p className="qr-instruction">
              Abra o app do seu banco e escaneie o código
            </p>
          </div>
        </div>

        {/* Código PIX */}
        <div className="pix-code-section">
          <h4>Ou copie o código PIX:</h4>
          <div className="pix-code-container">
            <div className="pix-code-text">
              {pixCode}
            </div>
            <button
              className={`copy-button ${copied ? 'copied' : ''}`}
              onClick={copyPixCode}
            >
              {copied ? '✓ Copiado!' : '📋 Copiar'}
            </button>
          </div>
        </div>

        {/* Status do pagamento */}
        <div className="payment-status">
          {paymentStatus === 'pending' && (
            <div className="status-pending">
              <div className="status-icon">🔍</div>
              <div className="status-text">
                <p><strong>Aguardando pagamento...</strong></p>
                <p>Assim que o pagamento for confirmado, você será redirecionado automaticamente.</p>
              </div>
            </div>
          )}

          {paymentStatus === 'processing' && (
            <div className="status-processing">
              <div className="status-icon loading">⏳</div>
              <div className="status-text">
                <p><strong>Processando pagamento...</strong></p>
                <p>Confirmando sua transação PIX. Aguarde alguns instantes.</p>
              </div>
            </div>
          )}
        </div>

        {/* Botão de simulação (apenas para demo) */}
        <div className="demo-section">
          <button
            className="simulate-button"
            onClick={simulatePayment}
            disabled={paymentStatus !== 'pending'}
          >
            🎯 Simular Pagamento (Demo)
          </button>
          <p className="demo-note">
            *Este é um ambiente de demonstração. Clique para simular o pagamento.
          </p>
        </div>

        {/* Informações de segurança */}
        <div className="security-info">
          <div className="security-item">
            <span className="security-icon">🔒</span>
            <span>Transação 100% segura</span>
          </div>
          <div className="security-item">
            <span className="security-icon">⚡</span>
            <span>Confirmação instantânea</span>
          </div>
          <div className="security-item">
            <span className="security-icon">🏦</span>
            <span>Todos os bancos aceitos</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PixPayment;
