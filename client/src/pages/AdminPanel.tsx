import { useState } from "react";
import { trpc } from "@/lib/trpc";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { toast } from "sonner";

export default function AdminPanel() {
  const [showAddKey, setShowAddKey] = useState(false);
  const [provider, setProvider] = useState<"openai" | "deepseek" | "claude" | "bunny" | "other">("openai");
  const [keyName, setKeyName] = useState("");
  const [apiKey, setApiKey] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const { data: keys, refetch } = trpc.admin.getApiKeys.useQuery();
  const addKeyMutation = trpc.admin.addApiKey.useMutation();

  const handleAddKey = async () => {
    if (!keyName || !apiKey) {
      toast.error("Preencha todos os campos");
      return;
    }

    setIsLoading(true);
    try {
      await addKeyMutation.mutateAsync({
        provider,
        keyName,
        key: apiKey,
      });

      toast.success("Chave de API adicionada com sucesso!");
      setKeyName("");
      setApiKey("");
      setShowAddKey(false);
      refetch();
    } catch (error) {
      toast.error("Erro ao adicionar chave de API");
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold mb-8">Admin Panel</h1>

        {/* API Keys Section */}
        <Card className="p-6 mb-8">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold">Chaves de API</h2>
            <Button onClick={() => setShowAddKey(!showAddKey)}>
              {showAddKey ? "Cancelar" : "Adicionar Chave"}
            </Button>
          </div>

          {showAddKey && (
            <div className="bg-muted p-6 rounded-lg mb-6 space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2">Provedor</label>
                <Select value={provider} onValueChange={(value: any) => setProvider(value)}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="openai">OpenAI</SelectItem>
                    <SelectItem value="deepseek">Deepseek</SelectItem>
                    <SelectItem value="claude">Claude</SelectItem>
                    <SelectItem value="bunny">Bunny.net</SelectItem>
                    <SelectItem value="other">Outro</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Nome da Chave</label>
                <Input
                  placeholder="Ex: OpenAI Production"
                  value={keyName}
                  onChange={(e) => setKeyName(e.target.value)}
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Chave de API</label>
                <Input
                  type="password"
                  placeholder="Cole sua chave de API aqui"
                  value={apiKey}
                  onChange={(e) => setApiKey(e.target.value)}
                />
              </div>

              <div className="flex gap-3">
                <Button onClick={handleAddKey} disabled={isLoading}>
                  {isLoading ? "Adicionando..." : "Adicionar"}
                </Button>
                <Button variant="outline" onClick={() => setShowAddKey(false)}>
                  Cancelar
                </Button>
              </div>
            </div>
          )}

          {/* List of API Keys */}
          <div className="space-y-3">
            {keys && keys.length > 0 ? (
              keys.map((key) => (
                <Card key={key.id} className="p-4 bg-muted">
                  <div className="flex justify-between items-center">
                    <div>
                      <p className="font-semibold">{key.keyName}</p>
                      <p className="text-sm text-muted-foreground">
                        Provedor: <span className="capitalize">{key.provider}</span>
                      </p>
                      <p className="text-xs text-muted-foreground">
                        Criada em: {new Date(key.createdAt).toLocaleDateString("pt-BR")}
                      </p>
                    </div>
                    <div className="flex items-center gap-3">
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-medium ${
                          key.isActive
                            ? "bg-green-100 text-green-800"
                            : "bg-red-100 text-red-800"
                        }`}
                      >
                        {key.isActive ? "Ativa" : "Inativa"}
                      </span>
                      <Button variant="destructive" size="sm">
                        Deletar
                      </Button>
                    </div>
                  </div>
                </Card>
              ))
            ) : (
              <p className="text-muted-foreground text-center py-8">
                Nenhuma chave de API configurada
              </p>
            )}
          </div>
        </Card>

        {/* Settings Section */}
        <Card className="p-6">
          <h2 className="text-2xl font-bold mb-6">Configurações da Plataforma</h2>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-2">Taxa de Comissão (%)</label>
              <Input type="number" placeholder="2.5" />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Preço Mínimo por Ação (USDC)</label>
              <Input type="number" placeholder="0.01" />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Preço Máximo por Ação (USDC)</label>
              <Input type="number" placeholder="1000" />
            </div>
            <Button>Salvar Configurações</Button>
          </div>
        </Card>
      </div>
    </div>
  );
}
