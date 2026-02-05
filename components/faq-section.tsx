"use client"

import { ChevronDown } from "lucide-react"
import { useState } from "react"
import { cn } from "@/lib/utils"

const faqs = [
  {
    question: "A vassoura inteligente 2 em 1 realmente funciona?",
    answer:
      "Sim. Ela combina varredora e sucao em um unico aparelho, com motor de 20.000 rpm para remover poeira e sujeira com precisao.",
  },
  {
    question: "Quanto tempo dura a bateria na pratica?",
    answer:
      "A autonomia varia conforme o uso e o nivel de sujeira. A bateria de polimero de litio 18650 (2000mAh) e recarregavel via USB.",
  },
  {
    question: "Ela e silenciosa?",
    answer:
      "Sim. A operacao e ultrasilenciosa, ideal para limpar sem incomodar o descanso ou o trabalho.",
  },
  {
    question: "Serve para quais ambientes?",
    answer:
      "Indicada para quartos, salas, escritorios e hoteis. Funciona muito bem em pisos frios, madeira, ceramica, laminado e azulejo.",
  },
  {
    question: "O que vem na embalagem?",
    answer:
      "1 cabeca de vassoura com bateria inclusa, 4 hastes extensoras, 1 manual e 1 cabo de dados USB.",
  },
  {
    question: "Como descartar a sujeira?",
    answer:
      "O reservatorio de po tem descarte por botao, rapido e pratico.",
  },
]

function FaqItem({ question, answer }: { question: string; answer: string }) {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <div
      className={cn(
        "bg-white border rounded-xl px-6 transition-colors",
        isOpen ? "border-primary/50 shadow-md" : "border-border",
      )}
    >
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between py-6 text-left text-foreground hover:text-primary font-semibold"
      >
        {question}
        <ChevronDown
          className={cn("w-5 h-5 text-muted-foreground transition-transform duration-200", isOpen && "rotate-180")}
        />
      </button>
      <div
        className={cn(
          "grid transition-all duration-200 ease-out",
          isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0",
        )}
      >
        <div className="overflow-hidden">
          <p className="text-muted-foreground pb-6 leading-relaxed">{answer}</p>
        </div>
      </div>
    </div>
  )
}

export function FaqSection() {
  return (
    <section className="pt-20 pb-36 px-6 bg-[#F5F7FA]">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-12">
          <span className="inline-block text-[#00BFA6] font-semibold text-sm tracking-wider uppercase mb-4">
            DÃšVIDAS FREQUENTES
          </span>
          <h2 className="text-3xl md:text-5xl font-black text-foreground mb-6">
            Ainda Tem <span className="text-primary">DÃºvidas</span>?
          </h2>
          <p className="text-muted-foreground text-lg">Respondemos as perguntas mais comuns dos nossos clientes</p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <FaqItem key={index} question={faq.question} answer={faq.answer} />
          ))}
        </div>

      </div>
    </section>
  )
}
