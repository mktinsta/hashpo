import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Eye, EyeOff, Copy, Trash2, Plus } from 'lucide-react';
import { trpc } from '@/lib/trpc';
import { useAuth } from '@/_core/hooks/useAuth';
import { toast } from 'sonner';

export default function AdminAPIPanel() {
  const { user } = useAuth();
  const [apiKeys, setApiKeys] = useState<any[]>([]);
  const [showValues, setShowValues] = useState<Record<string, boolean>>({});
  const [newKey, setNewKey] = useState({ name: '', value: '' });
  const [isAdding, setIsAdding] = useState(false);

  // Fetch API keys
  const { data: keys } = trpc.admin.getApiKeys.useQuery(undefined, {
    enabled: user?.role === 'admin',
  });

  // Add API key mutation
  const addKeyMutation = trpc.admin.addApiKey.useMutation({
    onSuccess: () => {
      toast.success('API key adicionada com sucesso!');
      setNewKey({ name: '', value: '' });
      setIsAdding(false);
    },
    onError: (error) => {
      toast.error(`Erro: ${error.message}`);
    },
  });

  // Delete API key mutation
  const deleteKeyMutation = trpc.admin.deleteApiKey.useMutation({
    onSuccess: () => {
      toast.success('API key deletada com sucesso!');
    },
    onError: (error) => {
      toast.error(`Erro: ${error.message}`);
    },
  });

  const handleAddKey = async () => {
    if (!newKey.name || !newKey.value) {
      toast.error('Preencha nome e valor da chave');
      return;
    }

    await addKeyMutation.mutateAsync({
      provider: 'other',
      keyName: newKey.name,
      key: newKey.value,
    });
  };

  const handleDeleteKey = async (keyId: number) => {
    if (confirm('Tem certeza que deseja deletar esta chave?')) {
      await deleteKeyMutation.mutateAsync({ id: keyId });
    }
  };

  const handleCopyKey = (value: string) => {
    navigator.clipboard.writeText(value);
    toast.success('Copiado para a área de transferência!');
  };

  const toggleShowValue = (keyId: number) => {
    setShowValues((prev) => ({
      ...prev,
      [keyId]: !prev[keyId],
    }));
  };

  if (user?.role !== 'admin') {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <Card className="p-8 text-center">
          <p className="text-foreground font-semibold">
            Acesso negado. Apenas administradores podem acessar este painel.
          </p>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background py-12 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-foreground mb-2">
            Gerenciador de API Keys
          </h1>
          <p className="text-muted-foreground">
            Gerencie todas as chaves de API de forma segura e criptografada
          </p>
        </div>

        {/* Add New Key Section */}
        <Card className="p-6 mb-8 border-2 border-blue-500">
          <h2 className="text-xl font-bold text-foreground mb-4">
            Adicionar Nova Chave
          </h2>

          {isAdding ? (
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Nome da Chave
                </label>
                <Input
                  placeholder="Ex: OpenAI, DeepSeek, SUNO, Sandicese.0"
                  value={newKey.name}
                  onChange={(e) =>
                    setNewKey({ ...newKey, name: e.target.value })
                  }
                  className="bg-background border-border"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Valor da Chave
                </label>
                <textarea
                  placeholder="Cole a chave de API aqui (será criptografada)"
                  value={newKey.value}
                  onChange={(e) =>
                    setNewKey({ ...newKey, value: e.target.value })
                  }
                  className="w-full h-24 p-3 bg-background border border-border rounded-lg text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div className="flex gap-3">
                <Button
                  onClick={handleAddKey}
                  disabled={addKeyMutation.isPending}
                  className="flex-1"
                >
                  {addKeyMutation.isPending ? 'Adicionando...' : 'Adicionar Chave'}
                </Button>
                <Button
                  onClick={() => {
                    setIsAdding(false);
                    setNewKey({ name: '', value: '' });
                  }}
                  variant="outline"
                  className="flex-1"
                >
                  Cancelar
                </Button>
              </div>
            </div>
          ) : (
            <Button
              onClick={() => setIsAdding(true)}
              className="w-full"
              variant="outline"
            >
              <Plus className="w-5 h-5 mr-2" />
              Adicionar Nova Chave
            </Button>
          )}
        </Card>

        {/* API Keys List */}
        <div className="space-y-4">
          <h2 className="text-xl font-bold text-foreground mb-4">
            Chaves Ativas ({keys?.length || 0})
          </h2>

          {keys && keys.length > 0 ? (
            keys.map((key) => (
              <Card key={key.id} className="p-6 border-2 border-border">
                <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="text-lg font-semibold text-foreground">
                    {key.keyName}
                  </h3>
                    <p className="text-sm text-muted-foreground">
                      Adicionada em:{' '}
                      {new Date(key.createdAt).toLocaleDateString('pt-BR')}
                    </p>
                  </div>
                  <Button
                    onClick={() => handleDeleteKey(key.id)}
                    disabled={deleteKeyMutation.isPending}
                    variant="destructive"
                    size="sm"
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>

                {/* Key Value Display */}
                <div className="bg-background p-4 rounded-lg border border-border">
                  <div className="flex items-center justify-between gap-2">
                    <code className="text-sm text-muted-foreground break-all">
                      {showValues[key.id]
                        ? key.keyName || '••••••••••••••••'
                        : '•'.repeat(16)}
                    </code>
                    <div className="flex gap-2">
                      <Button
                        onClick={() => toggleShowValue(key.id as any)}
                        variant="ghost"
                        size="sm"
                      >
                        {showValues[key.id] ? (
                          <EyeOff className="w-4 h-4" />
                        ) : (
                          <Eye className="w-4 h-4" />
                        )}
                      </Button>
                      <Button
                        onClick={() => handleCopyKey(key.keyName || '')}
                        variant="ghost"
                        size="sm"
                      >
                        <Copy className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </div>

                {/* Security Info */}
                <div className="mt-4 p-3 bg-blue-500/10 border border-blue-500/20 rounded-lg">
                  <p className="text-xs text-blue-600 dark:text-blue-400">
                    ✓ Esta chave está criptografada no banco de dados e nunca é
                    exposta em aberto
                  </p>
                </div>
              </Card>
            ))
          ) : (
            <Card className="p-8 text-center border-2 border-dashed border-border">
              <p className="text-muted-foreground">
                Nenhuma chave de API adicionada ainda
              </p>
            </Card>
          )}
        </div>

        {/* API Keys Reference */}
        <Card className="mt-8 p-6 bg-card border-2 border-border">
          <h3 className="text-lg font-bold text-foreground mb-4">
            Referência de Chaves Suportadas
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[
              {
                name: 'OpenAI',
                description: 'Para GPT-4, análises e respostas de IA',
                url: 'https://platform.openai.com/account/api-keys',
              },
              {
                name: 'DeepSeek',
                description: 'Para chat e análises de investimento',
                url: 'https://platform.deepseek.com/api-keys',
              },
              {
                name: 'Claude',
                description: 'Para análises profundas e relatórios',
                url: 'https://console.anthropic.com/account/keys',
              },
              {
                name: 'SUNO AI',
                description: 'Para criação de músicas',
                url: 'https://suno.com/api',
              },
              {
                name: 'Sandicese.0',
                description: 'Para criação de vídeos',
                url: 'https://sandicese.com/api',
              },
              {
                name: 'CoinGecko',
                description: 'Para dados de criptomoedas',
                url: 'https://www.coingecko.com/en/api',
              },
            ].map((api, idx) => (
              <div key={idx} className="p-3 bg-background rounded-lg border border-border">
                <h4 className="font-semibold text-foreground mb-1">{api.name}</h4>
                <p className="text-sm text-muted-foreground mb-2">
                  {api.description}
                </p>
                <a
                  href={api.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-blue-500 hover:text-blue-600 underline"
                >
                  Obter chave →
                </a>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}
