"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { TrendingUp, Plus, Eye, EyeOff } from "lucide-react"
import { useState } from "react"
import Image from "next/image"

export function BalanceSection() {
  const [showBalance, setShowBalance] = useState(true)
  const [showAddFundsModal, setShowAddFundsModal] = useState(false)

  return (
    <>
      <div className="mx-4 mt-6">
        <Card className="bg-gradient-to-br from-[#030303] via-[#713d36] to-[#030303] border-[#c9242b]/30 shadow-2xl shadow-[#c9242b]/20 rounded-2xl overflow-hidden">
          <CardContent className="p-6">
            <div className="text-center">
              <div className="mb-6">
                <div className="flex items-center justify-center mb-4">
                  <Image
                    src="/images/cryptlotto-brand.jpg"
                    alt="CryptLotto"
                    width={300}
                    height={90}
                    className="h-16 w-auto object-contain mix-blend-screen opacity-90"
                    style={{
                      filter: "brightness(1.2) contrast(1.1)",
                    }}
                  />
                </div>
                <div className="flex items-center justify-center gap-4">
                  <h2 className="text-lg font-semibold text-white">Valor Total Estimado</h2>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setShowBalance(!showBalance)}
                    className="text-gray-400 hover:text-white p-2"
                  >
                    {showBalance ? <Eye className="h-5 w-5" /> : <EyeOff className="h-5 w-5" />}
                  </Button>
                </div>
              </div>

              {/* Balance principal */}
              <div className="mb-6">
                <div className="text-5xl font-bold bg-gradient-to-r from-[#c9242b] to-[#9d3030] bg-clip-text text-transparent mb-2">
                  {showBalance ? "$12,847.50" : "••••••"}
                </div>
                <div className="text-sm text-gray-400 mb-1">USDC</div>
              </div>

              {/* Equivalencias en otras divisas */}
              <div className="grid grid-cols-2 gap-4 mb-6">
                <div className="bg-gradient-to-r from-[#f7931a]/10 to-[#f7931a]/5 border border-[#f7931a]/20 rounded-xl p-3">
                  <div className="flex items-center justify-center gap-2 mb-1">
                    <div className="w-4 h-4 bg-[#f7931a] rounded-full"></div>
                    <span className="text-xs text-gray-400">BTC</span>
                  </div>
                  <div className="text-lg font-semibold text-[#f7931a]">{showBalance ? "0.1245" : "••••••"}</div>
                </div>

                <div className="bg-gradient-to-r from-[#627eea]/10 to-[#627eea]/5 border border-[#627eea]/20 rounded-xl p-3">
                  <div className="flex items-center justify-center gap-2 mb-1">
                    <div className="w-4 h-4 bg-[#627eea] rounded-full"></div>
                    <span className="text-xs text-gray-400">ETH</span>
                  </div>
                  <div className="text-lg font-semibold text-[#627eea]">{showBalance ? "3.847" : "••••••"}</div>
                </div>

                <div className="bg-gradient-to-r from-[#00d4aa]/10 to-[#00d4aa]/5 border border-[#00d4aa]/20 rounded-xl p-3">
                  <div className="flex items-center justify-center gap-2 mb-1">
                    <div className="w-4 h-4 bg-[#00d4aa] rounded-full"></div>
                    <span className="text-xs text-gray-400">USDT</span>
                  </div>
                  <div className="text-lg font-semibold text-[#00d4aa]">{showBalance ? "12,847" : "••••••"}</div>
                </div>

                <div className="bg-gradient-to-r from-[#1fc7d4]/10 to-[#1fc7d4]/5 border border-[#1fc7d4]/20 rounded-xl p-3">
                  <div className="flex items-center justify-center gap-2 mb-1">
                    <div className="w-4 h-4 bg-[#1fc7d4] rounded-full"></div>
                    <span className="text-xs text-gray-400">COP</span>
                  </div>
                  <div className="text-lg font-semibold text-[#1fc7d4]">{showBalance ? "54.2M" : "••••••"}</div>
                </div>
              </div>

              {/* Indicador de tendencia */}
              <div className="flex items-center justify-center gap-2 mb-6">
                <TrendingUp className="h-5 w-5 text-green-500" />
                <span className="text-green-500 font-medium">+12.5% (24h)</span>
              </div>

              {/* Botón Agregar Fondos */}
              <Button
                onClick={() => setShowAddFundsModal(true)}
                className="w-full bg-gradient-to-r from-[#c9242b] to-[#9d3030] hover:from-[#9d3030] hover:to-[#713d36] text-white font-semibold py-4 rounded-xl transition-all duration-300 hover:scale-105 shadow-lg shadow-[#c9242b]/30"
              >
                <Plus className="h-5 w-5 mr-2" />
                Agregar Fondos
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Modal Agregar Fondos */}
      {showAddFundsModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-gradient-to-b from-[#030303] to-[#713d36] border border-[#c9242b]/30 rounded-2xl p-6 max-w-md w-full">
            <div className="text-center mb-6">
              <div className="w-16 h-16 bg-gradient-to-r from-[#c9242b] to-[#9d3030] rounded-full flex items-center justify-center mx-auto mb-4">
                <Plus className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-2">Agregar Fondos</h3>
              <p className="text-gray-300">Selecciona tu método de depósito preferido</p>
            </div>

            <div className="space-y-3 mb-6">
              <Button className="w-full bg-gradient-to-r from-[#f7931a]/20 to-[#f7931a]/10 border border-[#f7931a]/30 text-[#f7931a] hover:bg-[#f7931a]/20 rounded-xl h-14 justify-start">
                <div className="w-6 h-6 bg-[#f7931a] rounded-full mr-3"></div>
                Depositar Bitcoin (BTC)
              </Button>

              <Button className="w-full bg-gradient-to-r from-[#627eea]/20 to-[#627eea]/10 border border-[#627eea]/30 text-[#627eea] hover:bg-[#627eea]/20 rounded-xl h-14 justify-start">
                <div className="w-6 h-6 bg-[#627eea] rounded-full mr-3"></div>
                Depositar Ethereum (ETH)
              </Button>

              <Button className="w-full bg-gradient-to-r from-[#00d4aa]/20 to-[#00d4aa]/10 border border-[#00d4aa]/30 text-[#00d4aa] hover:bg-[#00d4aa]/20 rounded-xl h-14 justify-start">
                <div className="w-6 h-6 bg-[#00d4aa] rounded-full mr-3"></div>
                Depositar USDT
              </Button>

              <Button className="w-full bg-gradient-to-r from-[#c9242b]/20 to-[#c9242b]/10 border border-[#c9242b]/30 text-white hover:bg-[#c9242b]/20 rounded-xl h-14 justify-start">
                <div className="w-6 h-6 bg-[#c9242b] rounded-full mr-3"></div>
                Tarjeta de Crédito/Débito
              </Button>
            </div>

            <div className="flex gap-3">
              <Button
                onClick={() => setShowAddFundsModal(false)}
                variant="outline"
                className="flex-1 border-[#713d36]/30 text-gray-400 hover:text-white rounded-xl"
              >
                Cancelar
              </Button>
              <Button
                onClick={() => {
                  setShowAddFundsModal(false)
                  alert("🚀 Demo: Redirigiendo a pasarela de pagos segura...")
                }}
                className="flex-1 bg-[#c9242b] hover:bg-[#9d3030] text-white rounded-xl"
              >
                Continuar
              </Button>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
