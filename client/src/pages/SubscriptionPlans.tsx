import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Check } from 'lucide-react';
import { trpc } from '@/lib/trpc';
import { useAuth } from '@/_core/hooks/useAuth';

export default function SubscriptionPlans() {
  const { user } = useAuth();
  const [selectedPlan, setSelectedPlan] = useState<string | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);

  const plans = [
    {
      id: 'criador',
      name: 'Criador',
      price: 9.90,
      description: 'Para criadores iniciantes',
      features: [
        'Upload de vídeos/músicas',
        'Paywall básico ($5.99/ano)',
        '1 IA para análises',
        'Acesso a trending',
        'Suporte básico',
      ],
      color: 'border-blue-500',
    },
    {
      id: 'investidor',
      name: 'Investidor',
      price: 39.90,
      description: 'Para investidores profissionais',
      features: [
        'Acesso a TODAS as shares',
        'Buy/Sell de shares',
        '3 IAs especializadas',
        'Gráficos avançados',
        'Alertas em tempo real',
        'Portfolio analytics',
        'Suporte prioritário',
      ],
      color: 'border-green-500',
      popular: true,
    },
    {
      id: 'studio',
      name: 'Studio',
      price: 49.90,
      description: 'Para criadores profissionais',
      features: [
        'Tudo do Criador',
        'Acesso a SUNO AI',
        'Acesso a Sandicese.0',
        'Outras IAs de criação',
        'Cálculo automático de custos',
        'Suporte 24/7',
      ],
      color: 'border-purple-500',
    },
    {
      id: 'enterprise',
      name: 'Enterprise',
      price: 99.90,
      description: 'Para empresas e agências',
      features: [
        'Tudo do Investidor + Studio',
        'IAs ilimitadas',
        'API access',
        'White-label options',
        'Dedicated support',
        'Custom integrations',
      ],
      color: 'border-gold-500',
    },
  ];

  const subscribeToPlan = async (planId: string) => {
    if (!user) return;
    
    setIsProcessing(true);
    try {
      // TODO: Implement wallet payment flow
      console.log(`Subscribing to plan: ${planId}`);
      // Call tRPC mutation to create subscription
    } catch (error) {
      console.error('Subscription error:', error);
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="min-h-screen bg-background py-12 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-foreground mb-4">
            Planos de Assinatura
          </h1>
          <p className="text-lg text-muted-foreground">
            Escolha o plano perfeito para suas necessidades
          </p>
        </div>

        {/* Plans Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {plans.map((plan) => (
            <Card
              key={plan.id}
              className={`relative border-2 ${plan.color} overflow-hidden transition-transform hover:scale-105 ${
                plan.popular ? 'ring-2 ring-offset-2 ring-green-500' : ''
              }`}
            >
              {plan.popular && (
                <div className="absolute top-0 right-0 bg-green-500 text-white px-3 py-1 text-sm font-semibold rounded-bl-lg">
                  Popular
                </div>
              )}

              <div className="p-6">
                {/* Plan Name */}
                <h3 className="text-2xl font-bold text-foreground mb-2">
                  {plan.name}
                </h3>
                <p className="text-sm text-muted-foreground mb-4">
                  {plan.description}
                </p>

                {/* Price */}
                <div className="mb-6">
                  <div className="text-4xl font-bold text-foreground">
                    ${plan.price.toFixed(2)}
                  </div>
                  <p className="text-sm text-muted-foreground">/mês</p>
                </div>

                {/* Subscribe Button */}
                <Button
                  onClick={() => subscribeToPlan(plan.id)}
                  disabled={isProcessing}
                  className="w-full mb-6"
                  variant={plan.popular ? 'default' : 'outline'}
                >
                  {isProcessing ? 'Processando...' : 'Assinar Agora'}
                </Button>

                {/* Features List */}
                <div className="space-y-3">
                  {plan.features.map((feature, idx) => (
                    <div key={idx} className="flex items-start gap-3">
                      <Check className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                      <span className="text-sm text-foreground">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* Comparison Table */}
        <div className="mt-16">
          <h2 className="text-2xl font-bold text-foreground mb-8 text-center">
            Comparação Detalhada
          </h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b-2 border-border">
                  <th className="text-left py-4 px-4 font-semibold text-foreground">
                    Recurso
                  </th>
                  {plans.map((plan) => (
                    <th
                      key={plan.id}
                      className="text-center py-4 px-4 font-semibold text-foreground"
                    >
                      {plan.name}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {[
                  { name: 'Upload de Vídeos', features: [true, true, true, true] },
                  { name: 'Paywall', features: [true, true, true, true] },
                  { name: 'IAs', features: [1, 3, 'Unlimited', 'Unlimited'] },
                  { name: 'SUNO AI', features: [false, false, true, true] },
                  { name: 'Sandicese.0', features: [false, false, true, true] },
                  { name: 'API Access', features: [false, false, false, true] },
                  { name: 'White-label', features: [false, false, false, true] },
                ].map((row, idx) => (
                  <tr key={idx} className="border-b border-border">
                    <td className="py-4 px-4 text-foreground font-medium">
                      {row.name}
                    </td>
                    {row.features.map((feature, featureIdx) => (
                      <td
                        key={featureIdx}
                        className="text-center py-4 px-4 text-foreground"
                      >
                        {typeof feature === 'boolean' ? (
                          feature ? (
                            <Check className="w-5 h-5 text-green-500 mx-auto" />
                          ) : (
                            <span className="text-muted-foreground">—</span>
                          )
                        ) : (
                          feature
                        )}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* FAQ */}
        <div className="mt-16 max-w-3xl mx-auto">
          <h2 className="text-2xl font-bold text-foreground mb-8 text-center">
            Perguntas Frequentes
          </h2>
          <div className="space-y-4">
            {[
              {
                q: 'Posso mudar de plano a qualquer momento?',
                a: 'Sim! Você pode fazer upgrade ou downgrade do seu plano a qualquer momento. As mudanças entram em vigor no próximo ciclo de faturamento.',
              },
              {
                q: 'Como funciona o pagamento?',
                a: 'Usamos USDC na rede Polygon. Você conecta sua carteira MetaMask e aprova o pagamento. Sem taxas de plataforma, apenas gas fees (~$0.01).',
              },
              {
                q: 'Há período de teste gratuito?',
                a: 'Sim! Todos os planos têm 7 dias de teste gratuito. Sem necessidade de cartão de crédito.',
              },
              {
                q: 'Posso cancelar a qualquer momento?',
                a: 'Sim! Você pode cancelar sua assinatura a qualquer momento sem penalidades.',
              },
            ].map((item, idx) => (
              <div key={idx} className="bg-card p-4 rounded-lg border border-border">
                <h4 className="font-semibold text-foreground mb-2">{item.q}</h4>
                <p className="text-sm text-muted-foreground">{item.a}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
