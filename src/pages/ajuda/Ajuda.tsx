import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Separator } from "@/components/ui/separator"
import { Badge } from "@/components/ui/badge"
import {
  PhoneIcon,
  MessageCircleIcon,
  MapPinIcon,
  ClockIcon,
  ChevronRightIcon,
  ShieldCheckIcon,
} from "lucide-react"

const faqItems = [
  {
    pergunta: "Preciso agendar para levar meu carro?",
    resposta: "Para executar reparos, sim. Para orçamento, não é necessário agendar — o atendimento é por ordem de chegada.",
  },
  {
    pergunta: "A oficina atende carros blindados?",
    resposta: "Sim. Possuímos autorização para atender veículos blindados.",
  },
  {
    pergunta: "Quais seguradoras vocês atendem?",
    resposta: "Trabalhamos com as principais seguradoras do mercado. Entre em contato para confirmar a sua.",
  },
  {
    pergunta: "O orçamento é gratuito?",
    resposta: "Sim. Só haverá cobrança se houver necessidade de diagnóstico ou desmontagem/montagem de algum item.",
  },
  {
    pergunta: "Quanto tempo dura a garantia da pintura?",
    resposta: "1 ano para defeitos de pintura. Emitimos certificado de garantia para todos os serviços realizados.",
  },
  {
    pergunta: "A pintura nova combina com a original?",
    resposta: "Sim. Possuímos laboratório de tintas próprio e fazemos blend para garantir a correspondência exata com a cor original do veículo.",
  },
  {
    pergunta: "Posso parcelar o serviço?",
    resposta: "Sim, em até 3x sem juros nos cartões Visa e Mastercard. A partir de 4x, somente com juros da operadora de crédito.",
  },
  {
    pergunta: "Vocês avisam quando o carro estiver pronto?",
    resposta: "Sim. Avisamos via WhatsApp quando o veículo estiver pronto para retirada. Você também pode acompanhar o andamento do serviço pelo WhatsApp.",
  },
  {
    pergunta: "O carro pode ser retirado por outra pessoa?",
    resposta: "Sim, mediante aprovação do proprietário legal do veículo. Envie um portador autorizado.",
  },
  {
    pergunta: "Vocês têm estacionamento?",
    resposta: "Sim. Contamos com estacionamento próprio, sala de espera com Wi-Fi e café.",
  },
]

export default function Ajuda() {
  return (
    <div className="flex flex-1 flex-col">
      <div className="@container/main flex flex-1 flex-col gap-2">
        <div className="flex flex-col gap-4 py-4 md:gap-6 md:py-6">
          <div className="grid grid-cols-1 gap-4 px-4 lg:px-6 @xl/main:grid-cols-2 @5xl/main:grid-cols-4">

            <Card className="bg-gradient-to-t from-primary/5 to-card shadow-xs dark:bg-card">
              <CardHeader>
                <div className="flex items-center gap-2">
                  <PhoneIcon className="size-4 text-muted-foreground" />
                  <CardTitle className="text-base">Contato</CardTitle>
                </div>
                <CardDescription>Fale com a oficina</CardDescription>
              </CardHeader>
              <CardContent className="flex flex-col gap-3">
                <div className="flex flex-col gap-1">
                  <span className="text-xs text-muted-foreground">Telefone fixo</span>
                  <span className="text-sm font-medium">(00) 0000-0000</span>
                </div>
                <Separator />
                <div className="flex flex-col gap-1">
                  <span className="text-xs text-muted-foreground">WhatsApp</span>
                  <span className="text-sm font-medium">Agendamento e acompanhamento</span>
                </div>
                <Button size="sm">Abrir WhatsApp</Button>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-t from-primary/5 to-card shadow-xs dark:bg-card">
              <CardHeader>
                <div className="flex items-center gap-2">
                  <ClockIcon className="size-4 text-muted-foreground" />
                  <CardTitle className="text-base">Horário de Atendimento</CardTitle>
                </div>
                <CardDescription>Quando estamos abertos</CardDescription>
              </CardHeader>
              <CardContent className="flex flex-col gap-2">
                {[
                  { dia: "Segunda-feira", hora: "00h – 00h", ativo: true },
                  { dia: "Terça a Sexta", hora: "00h – 00h", ativo: true },
                  { dia: "Sábado", hora: "Fechado", ativo: false },
                  { dia: "Domingo", hora: "Fechado", ativo: false },
                ].map((h) => (
                  <div key={h.dia} className="flex items-center justify-between py-1">
                    <span className="text-sm">{h.dia}</span>
                    <Badge variant={h.ativo ? "default" : "outline"} className="text-xs">
                      {h.hora}
                    </Badge>
                  </div>
                ))}
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-t from-primary/5 to-card shadow-xs dark:bg-card">
              <CardHeader>
                <div className="flex items-center gap-2">
                  <MapPinIcon className="size-4 text-muted-foreground" />
                  <CardTitle className="text-base">Localização</CardTitle>
                </div>
                <CardDescription>Onde nos encontrar</CardDescription>
              </CardHeader>
              <CardContent className="flex flex-col gap-3">
                <div className="flex flex-col gap-1">
                  <span className="font-medium text-sm">Rua Exemplo, 100</span>
                  <span className="text-sm text-muted-foreground">Bairro – Cidade, UF</span>
                </div>
                <Separator />
                <div className="flex flex-col gap-1.5 text-sm text-muted-foreground">
                  <div className="flex items-center gap-2">
                    <div className="size-1.5 rounded-full bg-green-500" />
                    Estacionamento próprio
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="size-1.5 rounded-full bg-green-500" />
                    Sala de espera com Wi-Fi
                  </div>
                </div>
                <Button variant="outline" size="sm">Ver no mapa</Button>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-t from-primary/5 to-card shadow-xs dark:bg-card">
              <CardHeader>
                <div className="flex items-center gap-2">
                  <ShieldCheckIcon className="size-4 text-muted-foreground" />
                  <CardTitle className="text-base">Serviços</CardTitle>
                </div>
                <CardDescription>O que fazemos</CardDescription>
              </CardHeader>
              <CardContent className="flex flex-col gap-2">
                {[
                  "Funilaria",
                  "Pintura com cabine própria",
                  "Polimento técnico",
                  "Blend de pintura",
                  "Revisão de freios",
                  "Câmbio automático",
                  "Sinistros (seguradoras)",
                  "Veículos blindados",
                ].map((s) => (
                  <div key={s} className="flex items-center gap-2 py-0.5">
                    <ChevronRightIcon className="size-3 text-muted-foreground shrink-0" />
                    <span className="text-sm">{s}</span>
                  </div>
                ))}
              </CardContent>
            </Card>

          </div>

          <div className="px-4 lg:px-6">
            <Card className="bg-gradient-to-t from-primary/5 to-card shadow-xs dark:bg-card">
              <CardHeader>
                <CardTitle className="text-base">Perguntas Frequentes</CardTitle>
                <CardDescription>Dúvidas mais comuns dos clientes</CardDescription>
              </CardHeader>
              <CardContent className="flex flex-col gap-0">
                {faqItems.map((item, index) => (
                  <div key={item.pergunta}>
                    <div className="py-4">
                      <div className="font-medium text-sm mb-1">{item.pergunta}</div>
                      <div className="text-sm text-muted-foreground">{item.resposta}</div>
                    </div>
                    {index < faqItems.length - 1 && <Separator />}
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>

          <div className="px-4 lg:px-6">
            <Card className="bg-gradient-to-t from-primary/5 to-card shadow-xs dark:bg-card">
              <CardHeader>
                <div className="flex items-center gap-2">
                  <MessageCircleIcon className="size-4 text-muted-foreground" />
                  <CardTitle className="text-base">Enviar Mensagem</CardTitle>
                </div>
                <CardDescription>Não encontrou o que precisava? Nos envie uma mensagem.</CardDescription>
              </CardHeader>
              <CardContent className="flex flex-col gap-3">
                <div className="grid grid-cols-1 gap-3 @xl/main:grid-cols-2">
                  <Input placeholder="Seu nome" />
                  <Input placeholder="Telefone / WhatsApp" />
                </div>
                <Input placeholder="Assunto" />
                <textarea
                  className="flex min-h-[80px] w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring resize-none"
                  placeholder="Descreva sua dúvida ou solicite um orçamento..."
                />
                <Button size="sm" className="w-fit">Enviar mensagem</Button>
              </CardContent>
            </Card>
          </div>

        </div>
      </div>
    </div>
  )
}
