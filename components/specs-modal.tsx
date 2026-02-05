"use client"

import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Info, Check } from "lucide-react"

export function SpecsModal() {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button
          variant="outline"
          className="border-2 border-primary text-primary hover:bg-primary/10 font-bold bg-transparent"
        >
          <Info className="w-5 h-5 mr-2" />
          Ver Todas as Especificacoes
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-2xl font-black text-foreground">
            Especificacoes Tecnicas - Vassoura Inteligente 2 em 1
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-8 mt-6">
          {/* Caracteristicas Especiais */}
          <div className="bg-primary/5 border-2 border-primary/20 rounded-xl p-6">
            <h3 className="text-xl font-bold text-primary mb-4 flex items-center gap-2">
              <Check className="w-6 h-6" />
              Caracteristicas Especiais
            </h3>
            <ul className="space-y-3 text-foreground">
              <li className="flex items-start gap-3">
                <Check className="w-5 h-5 text-[#27AE60] flex-shrink-0 mt-0.5" />
                <span>Sucacao potente com motor de 20.000 rpm</span>
              </li>
              <li className="flex items-start gap-3">
                <Check className="w-5 h-5 text-[#27AE60] flex-shrink-0 mt-0.5" />
                <span>Operacao ultrasilenciosa para limpeza discreta</span>
              </li>
              <li className="flex items-start gap-3">
                <Check className="w-5 h-5 text-[#27AE60] flex-shrink-0 mt-0.5" />
                <span>ABS duravel com escovas robustas e pontas inteligentes</span>
              </li>
              <li className="flex items-start gap-3">
                <Check className="w-5 h-5 text-[#27AE60] flex-shrink-0 mt-0.5" />
                <span>Reservatorio de po com descarte por botao</span>
              </li>
              <li className="flex items-start gap-3">
                <Check className="w-5 h-5 text-[#27AE60] flex-shrink-0 mt-0.5" />
                <span>Bateria recarregavel via USB</span>
              </li>
            </ul>
          </div>

          {/* Grid de Especificacoes */}
          <div className="grid md:grid-cols-2 gap-6">
            {/* Detalhes do Produto */}
            <div className="space-y-4">
              <h3 className="text-lg font-bold text-foreground border-b-2 border-primary pb-2">Detalhes do Produto</h3>
              <div className="space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Tipo de item:</span>
                  <span className="font-semibold text-foreground">Aspirador de po 2 em 1</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Material:</span>
                  <span className="font-semibold text-foreground">ABS</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Comprimento:</span>
                  <span className="font-semibold text-foreground">aprox. 110 cm (sem a escova)</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Peso:</span>
                  <span className="font-semibold text-foreground">aprox. 1112 g</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Descarte:</span>
                  <span className="font-semibold text-foreground">Reservatorio com botao</span>
                </div>
              </div>
            </div>

            {/* Performance */}
            <div className="space-y-4">
              <h3 className="text-lg font-bold text-foreground border-b-2 border-primary pb-2">Performance</h3>
              <div className="space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Velocidade do motor:</span>
                  <span className="font-semibold text-foreground">20.000 rpm/min</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Operacao:</span>
                  <span className="font-semibold text-foreground">Ultrasilenciosa</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Funcao:</span>
                  <span className="font-semibold text-foreground">Varre e aspira (2 em 1)</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Bateria:</span>
                  <span className="font-semibold text-foreground">Polimero de litio 18650 2000mAh</span>
                </div>
              </div>
            </div>

            {/* Especificacoes Eletricas */}
            <div className="space-y-4">
              <h3 className="text-lg font-bold text-foreground border-b-2 border-primary pb-2">Especificacoes Eletricas</h3>
              <div className="space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Fonte de energia:</span>
                  <span className="font-semibold text-foreground">Bateria recarregavel</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Recarga:</span>
                  <span className="font-semibold text-foreground">USB</span>
                </div>
              </div>
            </div>

            {/* Dimensoes */}
            <div className="space-y-4">
              <h3 className="text-lg font-bold text-foreground border-b-2 border-primary pb-2">Dimensoes</h3>
              <div className="space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Comprimento:</span>
                  <span className="font-semibold text-foreground">aprox. 110 cm (sem a escova)</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Peso:</span>
                  <span className="font-semibold text-foreground">aprox. 1112 g</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Portatil:</span>
                  <span className="font-semibold text-foreground">Sim</span>
                </div>
              </div>
            </div>
          </div>

          {/* Superficies e Usos */}
          <div className="bg-[#F5F7FA] rounded-xl p-6">
            <h3 className="text-lg font-bold text-foreground mb-4">Superficies Recomendadas</h3>
            <div className="flex flex-wrap gap-3">
              {["Pisos frios", "Madeira", "Azulejo", "Ceramica", "Laminado", "Pisos duros"].map((surface) => (
                <span
                  key={surface}
                  className="bg-white border border-primary/30 px-4 py-2 rounded-lg text-sm font-medium text-foreground"
                >
                  {surface}
                </span>
              ))}
            </div>
          </div>

          {/* Componentes Incluidos */}
          <div className="bg-[#00BFA6]/5 border border-[#00BFA6]/20 rounded-xl p-6">
            <h3 className="text-lg font-bold text-foreground mb-4">Componentes Incluidos</h3>
            <div className="grid sm:grid-cols-2 gap-3 text-sm">
              <div className="flex items-center gap-2">
                <Check className="w-4 h-4 text-[#27AE60]" />
                <span>1 x Cabeca de vassoura (bateria inclusa)</span>
              </div>
              <div className="flex items-center gap-2">
                <Check className="w-4 h-4 text-[#27AE60]" />
                <span>4 x Hastes extensoras (cabo preto, verde aleatorio)</span>
              </div>
              <div className="flex items-center gap-2">
                <Check className="w-4 h-4 text-[#27AE60]" />
                <span>1 x Manual</span>
              </div>
              <div className="flex items-center gap-2">
                <Check className="w-4 h-4 text-[#27AE60]" />
                <span>1 x Cabo de dados USB</span>
              </div>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
