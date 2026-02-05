import { Clock, Home, Sparkles, Shield, Smile, ArrowRight, Droplets } from "lucide-react"
import { Button } from "@/components/ui/button"

const benefits = [
  {
    icon: Sparkles,
    title: "Sucacao Potente",
    description: "Motor de 20.000 rpm para remover poeira e sujeira com precisao.",
    highlight: "20.000 rpm",
    color: "text-primary",
    bgColor: "bg-primary/10",
  },
  {
    icon: Smile,
    title: "Operacao Ultrasilenciosa",
    description: "Limpeza leve e discreta, sem interromper o descanso ou trabalho.",
    highlight: "Silenciosa",
    color: "text-[#00BFA6]",
    bgColor: "bg-[#00BFA6]/10",
  },
  {
    icon: Home,
    title: "2 em 1: Varre e Aspira",
    description: "Combina varredora e sucao em um unico aparelho.",
    highlight: "Praticidade total",
    color: "text-[#00BFA6]",
    bgColor: "bg-[#00BFA6]/10",
  },
  {
    icon: Shield,
    title: "Material Duravel",
    description: "ABS de alta qualidade com escovas robustas e design inteligente nas pontas.",
    highlight: "Mais durabilidade",
    color: "text-primary",
    bgColor: "bg-primary/10",
  },
  {
    icon: Droplets,
    title: "Descarte por Botao",
    description: "Reservatorio de po com descarte pratico e seguro.",
    highlight: "Sem sujeira nas maos",
    color: "text-[#27AE60]",
    bgColor: "bg-[#27AE60]/10",
  },
  {
    icon: Clock,
    title: "USB Recarregavel",
    description: "Bateria 2000mAh para uso em quartos, salas, escritorios e hoteis.",
    highlight: "Portatil",
    color: "text-[#00BFA6]",
    bgColor: "bg-[#00BFA6]/10",
  },
]

export function BenefitsSection() {
  return (
    <section className="py-16 md:py-20 px-4 md:px-6 bg-white">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12 md:mb-16">
          <span className="inline-block text-[#00BFA6] font-semibold text-xs md:text-sm tracking-wider uppercase mb-3 md:mb-4">
            TRANSFORMACAO REAL
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-5xl font-black text-foreground mb-4 md:mb-6 text-balance px-2">
            O Que Vai <span className="text-primary">Mudar</span> na Sua Vida
          </h2>
          <p className="text-muted-foreground text-sm md:text-lg max-w-2xl mx-auto px-2">
            Nao e so uma vassoura. E uma <strong className="text-foreground">nova forma de viver.</strong>
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {benefits.map((benefit, index) => (
            <div key={index} className="group">
              <div className="flex gap-3 md:gap-4">
                <div
                  className={`w-12 h-12 md:w-14 md:h-14 ${benefit.bgColor} rounded-xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform`}
                >
                  <benefit.icon className={`w-6 h-6 md:w-7 md:h-7 ${benefit.color}`} />
                </div>
                <div className="min-w-0">
                  <h3 className="text-base md:text-lg font-bold text-foreground mb-1 md:mb-2">{benefit.title}</h3>
                  <p className="text-muted-foreground text-sm md:text-base mb-1 md:mb-2">{benefit.description}</p>
                  <span className={`inline-block ${benefit.color} text-xs md:text-sm font-semibold`}>
                    {benefit.highlight}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA vermelho */}
        <div className="mt-12 md:mt-16 text-center">
          <Button
            size="lg"
            className="text-base md:text-lg px-6 md:px-8 py-6 md:py-7 bg-[#E53935] hover:bg-[#C62828] text-white font-bold shadow-lg shadow-[#E53935]/30 rounded-xl"
            onClick={() => document.getElementById("oferta")?.scrollIntoView({ behavior: "smooth" })}
          >
            <span className="text-center">QUERO MINHA VASSOURA INTELIGENTE 2 EM 1</span>
            <ArrowRight className="w-4 h-4 md:w-5 md:h-5 ml-2" />
          </Button>
        </div>
      </div>
    </section>
  )
}
