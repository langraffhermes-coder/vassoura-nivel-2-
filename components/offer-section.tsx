import { ShieldCheck, Truck, CreditCard, Zap, ArrowRight, Sparkles } from "lucide-react"
import { Button } from "@/components/ui/button"
import { SavingsCalculator } from "./savings-calculator"
import { sharedState } from "./urgency-top-bar"
import { useEffect, useState } from "react"

export function OfferSection() {
  const [stockCount, setStockCount] = useState(sharedState.stockCount)
  const checkoutUrl = "https://seguro.dreamebrasil.com/api/public/shopify?product=1649182565758&store=16491"

  useEffect(() => {
    sharedState.init()
    setStockCount(sharedState.stockCount)
    const unsubscribe = sharedState.subscribe(() => setStockCount(sharedState.stockCount))
    return () => {
      unsubscribe()
    }
  }, [])

  return (
    <section id="oferta" className="py-16 md:py-20 px-4 md:px-6 bg-[#F5F7FA]">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-10 md:mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#E53935]/10 border border-[#E53935]/30 text-[#E53935] text-xs md:text-sm font-bold mb-3 md:mb-4">
            <Zap className="w-4 h-4" />
            <span className="hidden sm:inline">OFERTA ESPECIAL - ULTIMAS HORAS</span>
            <span className="sm:hidden">OFERTA ESPECIAL</span>
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-5xl font-black text-foreground mb-4 md:mb-6 text-balance px-2">
            Garanta a Sua <span className="text-gradient">Vassoura Inteligente 2 em 1</span> Agora
          </h2>
          <p className="text-muted-foreground text-sm md:text-lg max-w-2xl mx-auto px-2">
            Frete gratis para todo Brasil, garantia de 1 ano e suporte em portugues.
          </p>
        </div>

        <div className="bg-white rounded-3xl md:rounded-[32px] border border-border/70 shadow-premium overflow-hidden">
          <div className="bg-gradient-to-r from-[#00BFA6] to-[#2BB7DA] p-5 md:p-6 text-center">
            <div className="flex items-center justify-center gap-2 md:gap-3 text-white">
              <Truck className="w-5 h-5 md:w-6 md:h-6" />
              <p className="text-white font-black text-xl tracking-wide relative z-10">FRETE GRATIS PARA TODO BRASIL</p>
            </div>
          </div>

          <div className="p-6 md:p-10">
            <div className="text-center mb-6 md:mb-8">
              <div className="flex items-center justify-center gap-3 mb-3">
                <p className="text-muted-foreground line-through text-lg md:text-2xl">De R$ 160,00</p>
                <span className="bg-[#E53935] text-white text-xs md:text-sm font-bold px-2.5 py-1 rounded-full">
                  -78%
                </span>
              </div>
              <div className="flex items-center justify-center gap-2 text-[#1B3A57]">
                <span className="text-2xl md:text-3xl font-bold">R$</span>
                <span className="text-6xl sm:text-7xl md:text-9xl font-black text-gradient tracking-tighter">65,88</span>
              </div>
              <div className="mt-4 md:mt-5 inline-flex items-center gap-2 bg-[#F1F5F9] text-foreground text-xs md:text-sm px-3 md:px-4 py-2 rounded-full border border-border/60">
                <CreditCard className="w-4 h-4" />
                <span className="text-foreground font-bold text-center">Oferta valida somente para pagamento via PIX</span>
              </div>
            </div>

            <SavingsCalculator originalPrice={160} currentPrice={65.88} pixDiscount={5} showAnimation={true} />

            <div className="mt-6 md:mt-8">
              <Button
                size="lg"
                className="w-full text-sm sm:text-lg md:text-xl px-6 sm:px-8 md:px-10 py-5 sm:py-6 md:py-8 bg-gradient-to-r from-[#E53935] to-[#C62828] hover:from-[#C62828] hover:to-[#B71C1C] text-white font-black shadow-premium-lg shadow-[#E53935]/40 transition-all duration-300 hover:scale-[1.02] hover:-translate-y-0.5 rounded-xl whitespace-nowrap leading-tight inline-flex items-center justify-center gap-2"
                onClick={() => (window.location.href = checkoutUrl)}
              >
                <Sparkles className="w-5 h-5 md:w-6 md:h-6" />
                <span className="text-center">QUERO MINHA VASSOURA INTELIGENTE 2 EM 1</span>
                <ArrowRight className="w-4 h-4 md:w-5 md:h-5" />
              </Button>
            </div>

            <div className="mt-5 md:mt-6 bg-[#FCEAEA] text-[#C62828] rounded-full px-4 md:px-6 py-2.5 text-xs md:text-sm font-bold text-center">
              Estoque limitado: apenas <strong className="text-[#E53935] text-sm md:text-base">{stockCount} unidades</strong> disponiveis nesta oferta
            </div>

            <div className="mt-6 md:mt-8 grid grid-cols-3 gap-2 md:gap-4">
              <div className="flex flex-col items-center gap-2 text-center bg-[#F7FAFC] border border-border/70 rounded-2xl p-3 md:p-4">
                <Truck className="w-5 h-5 md:w-6 md:h-6 text-[#27AE60]" />
                <span className="text-xs md:text-sm text-foreground font-bold text-center">Frete Gratis</span>
                <span className="text-[10px] md:text-xs text-muted-foreground text-center">Para todo Brasil</span>
              </div>
              <div className="flex flex-col items-center gap-2 text-center bg-[#F7FAFC] border border-border/70 rounded-2xl p-3 md:p-4">
                <ShieldCheck className="w-5 h-5 md:w-6 md:h-6 text-[#27AE60]" />
                <span className="text-xs md:text-sm text-foreground font-bold text-center">Compra Segura</span>
                <span className="text-[10px] md:text-xs text-muted-foreground text-center">Site protegido</span>
              </div>
              <div className="flex flex-col items-center gap-2 text-center bg-[#F7FAFC] border border-border/70 rounded-2xl p-3 md:p-4">
                <CreditCard className="w-5 h-5 md:w-6 md:h-6 text-[#27AE60]" />
                <span className="text-xs md:text-sm text-foreground font-bold text-center">Entrega Rapida</span>
                <span className="text-[10px] md:text-xs text-muted-foreground text-center">3-7 dias uteis</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
