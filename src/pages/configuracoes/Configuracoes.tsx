import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import { Badge } from "@/components/ui/badge"
import { BuildingIcon, ShieldCheckIcon, UsersIcon, BellIcon, CreditCardIcon } from "lucide-react"

const seguradoras = [
  { nome: "Seguradora A", status: true },
  { nome: "Seguradora B", status: true },
  { nome: "Seguradora C", status: true },
  { nome: "Seguradora D", status: true },
  { nome: "Seguradora E", status: true },
  { nome: "Seguradora F", status: true },
  { nome: "Seguradora G", status: true },
  { nome: "Seguradora H", status: false },
]

const tecnicos = [
  { nome: "Técnico 1", cargo: "Funileiro Sênior", status: true },
  { nome: "Técnico 2", cargo: "Pintor Sênior", status: true },
  { nome: "Técnico 3", cargo: "Funileiro / Polimento", status: true },
]

export default function Configuracoes() {
  return (
    <div className="flex flex-1 flex-col">
      <div className="@container/main flex flex-1 flex-col gap-2">
        <div className="flex flex-col gap-4 py-4 md:gap-6 md:py-6">
          <div className="grid grid-cols-1 gap-4 px-4 lg:px-6 @xl/main:grid-cols-2">

            <Card className="bg-gradient-to-t from-primary/5 to-card shadow-xs dark:bg-card">
              <CardHeader>
                <div className="flex items-center gap-2">
                  <BuildingIcon className="size-4 text-muted-foreground" />
                  <CardTitle className="text-base">Dados da Oficina</CardTitle>
                </div>
                <CardDescription>Informações da empresa</CardDescription>
              </CardHeader>
              <CardContent className="flex flex-col gap-4">
                <div className="flex flex-col gap-2">
                  <Label htmlFor="razao">Razão Social</Label>
                  <Input id="razao" defaultValue="Nome da Oficina Ltda." />
                </div>
                <div className="flex flex-col gap-2">
                  <Label htmlFor="endereco">Endereço</Label>
                  <Input id="endereco" defaultValue="Rua Exemplo, 100 – Bairro, UF" />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div className="flex flex-col gap-2">
                    <Label htmlFor="telefone">Telefone</Label>
                    <Input id="telefone" defaultValue="(00) 0000-0000" />
                  </div>
                  <div className="flex flex-col gap-2">
                    <Label htmlFor="whatsapp">WhatsApp</Label>
                    <Input id="whatsapp" defaultValue="(00) 00000-0000" />
                  </div>
                </div>
                <div className="flex flex-col gap-2">
                  <Label>Horário de Funcionamento</Label>
                  <div className="rounded-md border px-3 py-2 text-sm text-muted-foreground">
                    Segunda: 00h – 00h &nbsp;|&nbsp; Terça a Sexta: 00h – 00h
                  </div>
                </div>
                <Button size="sm" className="w-fit">Salvar alterações</Button>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-t from-primary/5 to-card shadow-xs dark:bg-card">
              <CardHeader>
                <div className="flex items-center gap-2">
                  <ShieldCheckIcon className="size-4 text-muted-foreground" />
                  <CardTitle className="text-base">Seguradoras Credenciadas</CardTitle>
                </div>
                <CardDescription>Parceiros ativos para sinistros</CardDescription>
              </CardHeader>
              <CardContent className="flex flex-col gap-2">
                {seguradoras.map((s) => (
                  <div key={s.nome} className="flex items-center justify-between py-1">
                    <span className="text-sm font-medium">{s.nome}</span>
                    <Badge variant={s.status ? "default" : "outline"} className="text-xs">
                      {s.status ? "Ativa" : "Inativa"}
                    </Badge>
                  </div>
                ))}
                <Separator className="my-1" />
                <Button variant="outline" size="sm" className="w-fit">Adicionar seguradora</Button>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-t from-primary/5 to-card shadow-xs dark:bg-card">
              <CardHeader>
                <div className="flex items-center gap-2">
                  <UsersIcon className="size-4 text-muted-foreground" />
                  <CardTitle className="text-base">Equipe Técnica</CardTitle>
                </div>
                <CardDescription>Técnicos ativos na oficina</CardDescription>
              </CardHeader>
              <CardContent className="flex flex-col gap-3">
                {tecnicos.map((t) => (
                  <div key={t.nome} className="flex items-center justify-between py-1">
                    <div className="flex flex-col gap-0.5">
                      <span className="text-sm font-medium">{t.nome}</span>
                      <span className="text-xs text-muted-foreground">{t.cargo}</span>
                    </div>
                    <Badge variant="default" className="text-xs">Ativo</Badge>
                  </div>
                ))}
                <Separator className="my-1" />
                <Button variant="outline" size="sm" className="w-fit">Adicionar técnico</Button>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-t from-primary/5 to-card shadow-xs dark:bg-card">
              <CardHeader>
                <div className="flex items-center gap-2">
                  <BellIcon className="size-4 text-muted-foreground" />
                  <CardTitle className="text-base">Notificações</CardTitle>
                </div>
                <CardDescription>Alertas automáticos da oficina</CardDescription>
              </CardHeader>
              <CardContent className="flex flex-col gap-3">
                {[
                  { label: "OS pronta para entrega", desc: "Aviso ao cliente quando o veículo estiver pronto", active: true },
                  { label: "Autorização de seguradora", desc: "Alerta quando a seguradora autorizar o serviço", active: true },
                  { label: "Alteração de orçamento", desc: "Notifica o cliente sobre mudanças no valor", active: true },
                  { label: "Pesquisa de satisfação", desc: "Envio automático após entrega do veículo", active: false },
                ].map((item) => (
                  <div key={item.label} className="flex items-center justify-between py-1">
                    <div className="flex flex-col gap-0.5">
                      <span className="text-sm font-medium">{item.label}</span>
                      <span className="text-xs text-muted-foreground">{item.desc}</span>
                    </div>
                    <Badge variant={item.active ? "default" : "outline"} className="text-xs">
                      {item.active ? "Ativo" : "Inativo"}
                    </Badge>
                  </div>
                ))}
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-t from-primary/5 to-card shadow-xs dark:bg-card @xl/main:col-span-2">
              <CardHeader>
                <div className="flex items-center gap-2">
                  <CreditCardIcon className="size-4 text-muted-foreground" />
                  <CardTitle className="text-base">Formas de Pagamento</CardTitle>
                </div>
                <CardDescription>Meios aceitos na oficina</CardDescription>
              </CardHeader>
              <CardContent className="flex flex-col gap-4">
                <div className="grid grid-cols-2 gap-3 @xl/main:grid-cols-4">
                  {[
                    { meio: "Cartão de Crédito", detalhe: "Visa e Mastercard · até 3x sem juros" },
                    { meio: "Cartão de Débito", detalhe: "Visa e Mastercard" },
                    { meio: "PIX", detalhe: "Transferência instantânea" },
                    { meio: "Espécie", detalhe: "Dinheiro em mãos" },
                  ].map((p) => (
                    <div key={p.meio} className="flex flex-col gap-1 rounded-lg border p-3">
                      <span className="text-sm font-medium">{p.meio}</span>
                      <span className="text-xs text-muted-foreground">{p.detalhe}</span>
                    </div>
                  ))}
                </div>
                <p className="text-xs text-muted-foreground">
                  Parcelamento acima de 4x disponível com juros da operadora de crédito.
                </p>
              </CardContent>
            </Card>

          </div>
        </div>
      </div>
    </div>
  )
}
