import Image from "next/image"
import { Button } from "@/components/ui/button"

export function StickyCtaBar() {
  const checkoutUrl = "https://seguro.dreamebrasil.com/api/public/shopify?product=1649182565758&store=16491"

  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 bg-white border-t border-border/70 shadow-premium">
      <div className="mx-auto max-w-6xl px-4 md:px-6 py-3 md:py-4">
        <div className="flex flex-col md:flex-row items-center justify-between gap-3 md:gap-6">
          <div className="flex items-center gap-3">
            <div className="relative w-12 h-12 md:w-14 md:h-14 rounded-xl bg-[#F1F5F9] border border-border/60 overflow-hidden">
              <Image
                src="/images/produto-fotos-optimized/1.jpg"
                alt="Vassoura Inteligente 2 em 1"
                fill
                className="object-cover"
                sizes="56px"
              />
            </div>
            <div>
              <p className="font-black text-foreground text-lg md:text-xl mb-1">Vassoura Inteligente 2 em 1</p>
              <div className="flex items-center gap-2">
                <span className="line-through text-muted-foreground text-sm md:text-base font-medium">R$ 160</span>
                <span className="text-[#E53935] font-black text-2xl md:text-3xl">R$ 65,88</span>
              </div>
            </div>
          </div>

          <Button
            size="lg"
            className="w-full md:w-auto text-sm sm:text-base md:text-lg px-6 sm:px-8 md:px-10 py-4 md:py-5 bg-gradient-to-r from-[#E53935] to-[#C62828] hover:from-[#C62828] hover:to-[#B71C1C] text-white font-black shadow-premium-lg shadow-[#E53935]/40 transition-all duration-300 rounded-xl whitespace-nowrap leading-tight inline-flex items-center justify-center gap-2"
            onClick={() => (window.location.href = checkoutUrl)}
          >
            <span className="hidden sm:inline">QUERO MEU Vassoura Inteligente 2 em 1</span>
            <span className="sm:hidden">QUERO COMPRAR</span>
          </Button>
        </div>
      </div>
    </div>
  )
}
