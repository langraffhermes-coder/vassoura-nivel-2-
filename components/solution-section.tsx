import { Check, Zap, Battery, Sparkles, Wind, Feather, Droplets, Thermometer, RotateCw } from "lucide-react"
import { SpecsModal } from "./specs-modal"

const features = [
  {
    icon: Zap,
    title: "Sucacao de 20.000 rpm",
    description: "Motor potente para remover poeira e sujeira com precisao.",
    color: "text-primary",
    bgColor: "bg-primary/10",
  },
  {
    icon: Wind,
    title: "Operacao Ultrasilenciosa",
    description: "Limpeza discreta que nao interrompe o descanso ou trabalho.",
    color: "text-[#E53935]",
    bgColor: "bg-[#E53935]/10",
  },
  {
    icon: Sparkles,
    title: "2 em 1: Varre e Aspira",
    description: "Uma unica ferramenta para varrer e aspirar com eficiencia.",
    color: "text-[#00BFA6]",
    bgColor: "bg-[#00BFA6]/10",
  },
  {
    icon: Droplets,
    title: "Descarte por Botao",
    description: "Reservatorio de po com descarte pratico e seguro.",
    color: "text-primary",
    bgColor: "bg-primary/10",
  },
  {
    icon: Feather,
    title: "Leve e Portatil",
    description: "Aproximadamente 1112 g para uso confortavel no dia a dia.",
    color: "text-[#00BFA6]",
    bgColor: "bg-[#00BFA6]/10",
  },
  {
    icon: Battery,
    title: "USB Recarregavel",
    description: "Bateria 18650 de 2000mAh com recarga via USB.",
    color: "text-[#27AE60]",
    bgColor: "bg-[#27AE60]/10",
  },
  {
    icon: RotateCw,
    title: "Design Inteligente",
    description: "Escovas robustas e pontas pensadas para alcancar cantos.",
    color: "text-primary",
    bgColor: "bg-primary/10",
  },
  {
    icon: Thermometer,
    title: "Uso Versatil",
    description: "Ideal para quartos, salas, escritorios e hoteis.",
    color: "text-[#00BFA6]",
    bgColor: "bg-[#00BFA6]/10",
  },
]

export function SolutionSection() {
  return (
    <section className="py-20 px-6 bg-[#F5F7FA]">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <span className="inline-block text-[#00BFA6] font-semibold text-sm tracking-wider uppercase mb-4">
            A SOLUCAO DEFINITIVA
          </span>
          <h2 className="text-3xl md:text-5xl font-black text-foreground mb-6 text-balance">
            Apresentamos a <span className="text-primary">Vassoura Inteligente 2 em 1</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            A solucao pratica para manter casa e escritorio impecaveis com o minimo esforco.
          </p>
        </div>

        {/* Product Image Placeholder with badges */}
        <div className="relative mb-16">
          <div className="absolute -top-4 left-1/2 -translate-x-1/2 z-10">
            <span className="bg-primary text-primary-foreground px-4 py-2 rounded-full text-sm font-bold shadow-lg">
              MAIS VENDIDO 2024
            </span>
          </div>
          <div className="aspect-[16/9] max-w-4xl mx-auto bg-white rounded-3xl border-2 border-primary/20 flex items-center justify-center overflow-hidden shadow-xl">
            <div className="text-center p-8">
              <div className="w-40 h-40 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
                <Droplets className="w-20 h-20 text-primary" />
              </div>
              <p className="text-foreground text-xl font-bold">Vassoura Inteligente 2 em 1</p>
              <p className="text-muted-foreground mt-2">Vassoura de Chao Sem Fio 2 em 1</p>
              <p className="text-sm text-muted-foreground mt-1">USB Recarregavel</p>
            </div>
          </div>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-white border border-border rounded-2xl p-6 hover:border-primary/50 transition-all hover:shadow-lg"
            >
              <div className={`w-14 h-14 ${feature.bgColor} rounded-xl flex items-center justify-center mb-4`}>
                <feature.icon className={`w-7 h-7 ${feature.color}`} />
              </div>
              <h3 className="text-lg font-bold text-foreground mb-2">{feature.title}</h3>
              <p className="text-muted-foreground text-sm">{feature.description}</p>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <SpecsModal />
        </div>

        {/* Checkmarks - verde */}
        <div className="mt-12 flex flex-wrap justify-center gap-x-8 gap-y-4">
          {["Sem Fio", "2 em 1", "Ultrasilenciosa", "USB Recarregavel", "Leve (1,1 kg)"].map((item) => (
            <div key={item} className="flex items-center gap-2">
              <Check className="w-5 h-5 text-[#27AE60]" />
              <span className="text-foreground font-medium">{item}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
