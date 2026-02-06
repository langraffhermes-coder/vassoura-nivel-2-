import { useMemo } from "react"

interface SavingsCalculatorProps {
  originalPrice?: number
  currentPrice?: number
  pixDiscount?: number
  showAnimation?: boolean
}

export function SavingsCalculator({
  originalPrice = 160,
  currentPrice = 65.88,
  pixDiscount = 5,
  showAnimation = true,
}: SavingsCalculatorProps) {
  const savings = useMemo(() => {
    const discount = originalPrice - currentPrice
    return discount.toFixed(2).replace(".", ",")
  }, [originalPrice, currentPrice])

  const percentOff = useMemo(() => {
    const percent = ((originalPrice - currentPrice) / originalPrice) * 100
    return Math.round(percent)
  }, [originalPrice, currentPrice])

  return (
    <div
      className={`bg-[#EAF8F1] border border-[#B7E4C7] rounded-2xl p-5 md:p-6 text-center ${
        showAnimation ? "animate-fade-in" : ""
      }`}
    >
      <div className="inline-flex items-center gap-2 text-[#27AE60] font-bold text-xs md:text-sm mb-2">
        <span className="inline-block w-2 h-2 bg-[#27AE60] rounded-full animate-pulse" />
        SUA ECONOMIA TOTAL
      </div>
      <p className="text-[#27AE60] text-2xl md:text-3xl font-black">R$ {savings}</p>
      <p className="text-muted-foreground text-xs md:text-sm mt-1">
        Desconto de {percentOff}% - R$ {savings}
      </p>
      <p className="text-[#27AE60] text-xs md:text-sm mt-2 font-semibold">
        Voce esta economizando mais de R$ {savings} nesta compra.
      </p>
      <div className="mt-3 md:mt-4 text-xs md:text-sm text-muted-foreground">
        Pagamento via PIX com {pixDiscount}% OFF adicional
      </div>
    </div>
  )
}
