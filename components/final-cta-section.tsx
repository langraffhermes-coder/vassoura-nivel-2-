import { useEffect, useState } from "react"
import { Button } from "@/components/ui/button"
import { sharedState } from "./urgency-top-bar"

export function FinalCtaSection() {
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
    <section className="py-16 md:py-20 px-4 md:px-6 bg-gradient-to-br from-[#0B0F14] via-[#0D1117] to-[#0B0F14]">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-10 md:mb-12">
          <h2 className="text-2xl sm:text-3xl md:text-5xl font-black text-white mb-4 md:mb-6 text-balance px-2">
            Voce Tem <span className="text-primary">2 Opcoes</span> Agora
          </h2>
          <p className="text-[#AAB4C3] text-sm md:text-lg max-w-2xl mx-auto px-2">
            A escolha e sua. Mas esta oferta nao vai durar muito.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 md:gap-8">
          <div className="bg-white/5 border border-white/10 rounded-2xl p-6 md:p-8">
            <h3 className="text-lg sm:text-xl font-bold text-muted-foreground mb-4">Opcao 1: Fechar esta pagina</h3>
            <ul className="text-[#AAB4C3] text-sm md:text-base space-y-2">
              <li>Continuar limpando do jeito antigo</li>
              <li>Perder tempo com vassouras comuns</li>
              <li>Gastar mais comprando varios equipamentos</li>
            </ul>
          </div>

          <div className="bg-white rounded-2xl p-6 md:p-8 border border-primary/40 shadow-premium">
            <h3 className="text-lg sm:text-xl font-bold text-foreground mb-4">Opcao 2: Garantir sua Vassoura Inteligente 2 em 1</h3>
            <ul className="text-foreground text-sm md:text-base space-y-2">
              <li>Limpeza rapida e eficiente</li>
              <li>Operacao silenciosa</li>
              <li>Descarte por botao</li>
              <li>USB recarregavel</li>
            </ul>

            <div className="mt-6 md:mt-8 p-4 bg-[#F7FAFC] border border-border/70 rounded-xl text-center">
              <p className="text-muted-foreground text-sm md:text-base">De R$ 160</p>
              <p className="text-[#E53935] text-3xl md:text-4xl font-black">R$ 65,88</p>
              <p className="text-muted-foreground text-xs md:text-sm mt-1">ou 12x sem juros</p>
            </div>

            <Button
              size="lg"
              className="w-full mt-6 md:mt-8 text-sm sm:text-lg md:text-xl px-6 sm:px-8 md:px-10 py-5 sm:py-6 md:py-8 bg-gradient-to-r from-[#E53935] to-[#C62828] hover:from-[#C62828] hover:to-[#B71C1C] text-white font-black shadow-premium-lg shadow-[#E53935]/40 transition-all duration-300 rounded-xl whitespace-nowrap leading-tight inline-flex items-center justify-center gap-2"
              onClick={() => (window.location.href = checkoutUrl)}
            >
              GARANTIR MINHA VASSOURA AGORA
            </Button>

            <div className="mt-4 text-center text-xs md:text-sm text-muted-foreground">
              Estoque limitado: apenas <strong className="text-[#E53935]">{stockCount} unidades</strong> restantes
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
