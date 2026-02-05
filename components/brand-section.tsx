"use client"

import { ShieldCheck, Headphones, Truck, BadgeCheck } from "lucide-react"

const reasons = [
  {
    icon: ShieldCheck,
    title: "Garantia e Compra Segura",
    desc: "Produto com politica de devolucao simples e suporte ao cliente sem burocracia.",
  },
  {
    icon: Truck,
    title: "Entrega e Rastreamento",
    desc: "Envio rapido com codigo de rastreio para acompanhar o pedido ate a sua casa.",
  },
  {
    icon: BadgeCheck,
    title: "Qualidade Garantida",
    desc: "Controle de qualidade e materiais duraveis para uso continuo no dia a dia.",
  },
  {
    icon: Headphones,
    title: "Suporte em Portugues",
    desc: "Atendimento pronto para tirar duvidas antes e depois da compra.",
  },
]

export function BrandSection() {
  return (
    <section className="py-14 px-4 md:px-6 bg-card border-y border-border/60">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-8 md:mb-12">
          <span className="inline-block text-primary font-semibold text-xs md:text-sm tracking-wider uppercase mb-3">
            Por que comprar aqui
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-foreground text-balance px-2">
            Compra segura, suporte e entrega confiavel
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          {reasons.map((item, idx) => (
            <div
              key={idx}
              className="bg-white border border-border rounded-2xl p-5 md:p-6 flex items-start gap-3 md:gap-4 shadow-sm"
            >
              <div className="w-11 h-11 md:w-12 md:h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                <item.icon className="w-5 h-5 md:w-6 md:h-6" />
              </div>
              <div className="space-y-1">
                <h3 className="text-base md:text-lg font-bold text-foreground leading-snug">{item.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
