import { Gift } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useState, useEffect } from "react"

interface ExitIntentModalProps {
  isOpen: boolean
  onClose: () => void
  onAccept: () => void
}

export function ExitIntentModal({ isOpen, onClose, onAccept }: ExitIntentModalProps) {
  const [timeLeft, setTimeLeft] = useState(120)

  useEffect(() => {
    if (!isOpen) return
    setTimeLeft(120)

    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer)
          return 0
        }
        return prev - 1
      })
    }, 1000)

    return () => clearInterval(timer)
  }, [isOpen])

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 px-4">
      <div className="relative w-full max-w-lg rounded-3xl overflow-hidden shadow-2xl">
        <div className="bg-gradient-to-r from-[#E53935] to-[#C62828] text-white p-6">
          <div className="flex items-center gap-3">
            <div className="bg-white/20 rounded-full p-2">
              <Gift className="w-6 h-6" />
            </div>
            <div>
              <span className="font-black text-lg">OFERTA IMPERDIVEL!</span>
              <p className="text-white/90 text-sm">Aproveite esta oportunidade unica para economizar ainda mais</p>
            </div>
          </div>
        </div>

        <div className="bg-white p-6 md:p-8">
          <div className="text-center mb-6">
            <p className="text-muted-foreground text-sm md:text-base mb-2">Somente por alguns minutos</p>
            <div className="text-3xl font-black text-[#E53935]">
              {Math.floor(timeLeft / 60)}:{String(timeLeft % 60).padStart(2, "0")}
            </div>
          </div>

          <div className="bg-[#F7FAFC] border border-border/70 rounded-2xl p-4 md:p-5 text-center mb-6">
            <p className="text-muted-foreground text-sm md:text-base">De R$ 160</p>
            <p className="text-[#E53935] text-3xl md:text-4xl font-black">R$ 65,88</p>
            <p className="text-xs md:text-sm text-muted-foreground mt-1">Pagamento via PIX</p>
          </div>

          <div className="flex flex-col gap-3">
            <Button
              size="lg"
              className="w-full bg-gradient-to-r from-[#E53935] to-[#C62828] hover:from-[#C62828] hover:to-[#B71C1C] text-white font-black py-4 rounded-xl"
              onClick={onAccept}
            >
              QUERO APROVEITAR ESSA OFERTA
            </Button>
            <button onClick={onClose} className="text-muted-foreground text-sm hover:text-foreground">
              Nao, obrigado
            </button>
          </div>

          <div className="mt-5 text-center text-xs md:text-sm text-muted-foreground">
            Cupom valido apenas para esta sessao
          </div>
        </div>
      </div>
    </div>
  )
}
