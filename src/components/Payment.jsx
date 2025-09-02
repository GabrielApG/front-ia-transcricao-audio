import React, { useState } from 'react';
import './Payment.css';
import PixPayment from './PixPayment';

const Payment = ({ onBack }) => {
  const [selectedPlan, setSelectedPlan] = useState('pro');
  const [billingCycle, setBillingCycle] = useState('monthly');
  const [loading, setLoading] = useState(false);
  const [showPixPayment, setShowPixPayment] = useState(false);

  const plans = {
    basic: {
      name: 'Básico',
      monthly: 9.90,
      yearly: 99.00,
      features: [
        'Até 10 horas de transcrição por mês',
        'Suporte a 5 idiomas',
        'Qualidade padrão',
        'Suporte por email'
      ]
    },
    pro: {
      name: 'Profissional',
      monthly: 29.90,
      yearly: 299.00,
      features: [
        'Até 50 horas de transcrição por mês',
        'Suporte a 25+ idiomas',
        'Qualidade premium',
        'Detecção avançada de fala',
        'Suporte prioritário',
        'API de integração'
      ],
      popular: true
    },
    enterprise: {
      name: 'Empresarial',
      monthly: 99.90,
      yearly: 999.00,
      features: [
        'Transcrições ilimitadas',
        'Todos os idiomas disponíveis',
        'Qualidade máxima',
        'IA avançada de processamento',
        'Suporte 24/7',
        'API completa',
        'Integração personalizada',
        'Relatórios e analytics'
      ]
    }
  };

  const handlePurchase = async () => {
    if (selectedPlan === 'pro') {
      // Para o plano profissional, mostrar tela PIX
      setShowPixPayment(true);
      return;
    }
    
    setLoading(true);
    
    // Simular processamento de pagamento para outros planos
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    alert(`Plano ${plans[selectedPlan].name} (${billingCycle === 'monthly' ? 'Mensal' : 'Anual'}) adquirido com sucesso!`);
    setLoading(false);
  };
  
  const handlePixBack = () => {
    setShowPixPayment(false);
  };
  
  const handlePixSuccess = () => {
    setShowPixPayment(false);
    onBack();
  };

  const getPrice = (planKey) => {
    const plan = plans[planKey];
    return billingCycle === 'monthly' ? plan.monthly : plan.yearly;
  };

  const getSavings = (planKey) => {
    const plan = plans[planKey];
    const monthlyTotal = plan.monthly * 12;
    const yearlyPrice = plan.yearly;
    const savings = monthlyTotal - yearlyPrice;
    const percentage = Math.round((savings / monthlyTotal) * 100);
    return { amount: savings, percentage };
  };

  if (showPixPayment) {
    return (
      <PixPayment 
        plan={plans[selectedPlan]}
        billingCycle={billingCycle}
        onBack={handlePixBack}
        onSuccess={handlePixSuccess}
      />
    );
  }
  
  return (
    <div className="payment-container">
      {/* Exemplo de tradução */}
      <div className="translation-example">
        <div className="translation-header">
          <h3>🎯 Exemplo de Tradução</h3>
          <p>Veja a qualidade da nossa transcrição em ação</p>
        </div>
        <div className="translation-content">
          <div className="audio-info">
            <span className="audio-icon">🎵</span>
            <span>Áudio: Reunião de negócios (2:30min)</span>
          </div>
          <div className="transcription-result">
            <p>
              <strong>Participante 1:</strong> "Bom dia pessoal, vamos começar nossa reunião sobre o projeto Q3. 
              Temos alguns pontos importantes para discutir hoje."
            </p>
            <p>
              <strong>Participante 2:</strong> "Perfeito! Preparei o relatório de progresso. 
              Estamos 85% concluídos com as metas estabelecidas."
            </p>
          </div>
          <div className="translation-stats">
            <span className="stat">✅ 99.2% Precisão</span>
            <span className="stat">⚡ Processado em 15s</span>
            <span className="stat">🗣️ 2 Falantes identificados</span>
          </div>
        </div>
      </div>

      <div className="payment-content">
        <div className="payment-header">
          <button className="back-button" onClick={onBack}>
            ← Voltar
          </button>
          <h1>Escolha seu Plano</h1>
          <p>Selecione o plano ideal para suas necessidades de transcrição</p>
        </div>

        {/* Toggle de ciclo de cobrança */}
        <div className="billing-toggle">
          <div className="toggle-container">
            <button 
              className={`toggle-option ${billingCycle === 'monthly' ? 'active' : ''}`}
              onClick={() => setBillingCycle('monthly')}
            >
              Mensal
            </button>
            <button 
              className={`toggle-option ${billingCycle === 'yearly' ? 'active' : ''}`}
              onClick={() => setBillingCycle('yearly')}
            >
              Anual
              <span className="savings-badge">Economize até 17%</span>
            </button>
          </div>
        </div>

        {/* Planos */}
        <div className="plans-grid">
          {Object.entries(plans).map(([key, plan]) => {
            const savings = getSavings(key);
            return (
              <div 
                key={key}
                className={`plan-card ${
                  selectedPlan === key ? 'selected' : ''
                } ${plan.popular ? 'popular' : ''}`}
                onClick={() => setSelectedPlan(key)}
              >
                {plan.popular && <div className="popular-badge">Mais Popular</div>}
                
                <div className="plan-header">
                  <h3>{plan.name}</h3>
                  <div className="plan-price">
                    <span className="currency">R$</span>
                    <span className="amount">{getPrice(key).toFixed(2)}</span>
                    <span className="period">/{billingCycle === 'monthly' ? 'mês' : 'ano'}</span>
                  </div>
                  {billingCycle === 'yearly' && (
                    <div className="savings-info">
                      Economize R$ {savings.amount.toFixed(2)} ({savings.percentage}%)
                    </div>
                  )}
                </div>

                <div className="plan-features">
                  {plan.features.map((feature, index) => (
                    <div key={index} className="feature-item">
                      <span className="feature-check">✓</span>
                      <span>{feature}</span>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        {/* Resumo do pedido */}
        <div className="order-summary">
          <h3>Resumo do Pedido</h3>
          <div className="summary-item">
            <span>Plano {plans[selectedPlan].name}</span>
            <span>R$ {getPrice(selectedPlan).toFixed(2)}</span>
          </div>
          <div className="summary-item">
            <span>Ciclo de cobrança</span>
            <span>{billingCycle === 'monthly' ? 'Mensal' : 'Anual'}</span>
          </div>
          {billingCycle === 'yearly' && (
            <div className="summary-item savings">
              <span>Economia anual</span>
              <span>-R$ {getSavings(selectedPlan).amount.toFixed(2)}</span>
            </div>
          )}
          <div className="summary-total">
            <span>Total</span>
            <span>R$ {getPrice(selectedPlan).toFixed(2)}</span>
          </div>
        </div>

        {/* Botão de compra */}
        <button 
          className="purchase-button"
          onClick={handlePurchase}
          disabled={loading}
        >
          {loading ? 'Processando...' : `Assinar Plano ${plans[selectedPlan].name}`}
        </button>

        {/* Informações de segurança */}
        <div className="security-info">
          <div className="security-item">
            <span className="security-icon">🔒</span>
            <span>Pagamento 100% seguro</span>
          </div>
          <div className="security-item">
            <span className="security-icon">↩️</span>
            <span>Cancele a qualquer momento</span>
          </div>
          <div className="security-item">
            <span className="security-icon">💳</span>
            <span>Cartão, PIX ou boleto</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Payment;