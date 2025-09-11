"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Clock, TrendingUp, Users } from "lucide-react"

export function DailyLotteries() {
  const lotteries = [
    {
      name: "ETH",
      fullName: "Ethereum Power",
      prize: "15.5 ETH",
      prizeUSD: "$42,350",
      time: "14:00",
      timeLeft: "2h 15m",
      participants: "12.5K",
      color: "#627eea",
      bgColor: "from-[#627eea]/20 to-[#627eea]/5",
      borderColor: "border-[#627eea]/30",
    },
    {
      name: "USDT",
      fullName: "Tether Mega",
      prize: "25,000 USDT",
      prizeUSD: "$25,000",
      time: "16:00",
      timeLeft: "4h 15m",
      participants: "18.7K",
      color: "#00d4aa",
      bgColor: "from-[#00d4aa]/20 to-[#00d4aa]/5",
      borderColor: "border-[#00d4aa]/30",
    },
    {
      name: "SOL",
      fullName: "Solana Flash",
      prize: "850 SOL",
      prizeUSD: "$89,250",
      time: "18:00",
      timeLeft: "6h 15m",
      participants: "9.2K",
      color: "#9945ff",
      bgColor: "from-[#9945ff]/20 to-[#9945ff]/5",
      borderColor: "border-[#9945ff]/30",
    },
    {
      name: "TRX",
      fullName: "Tron Express",
      prize: "500K TRX",
      prizeUSD: "$8,500",
      time: "20:00",
      timeLeft: "8h 15m",
      participants: "15.3K",
      color: "#ff060a",
      bgColor: "from-[#ff060a]/20 to-[#ff060a]/5",
      borderColor: "border-[#ff060a]/30",
    },
    {
      name: "XRP",
      fullName: "Ripple Rush",
      prize: "75K XRP",
      prizeUSD: "$45,750",
      time: "22:00",
      timeLeft: "10h 15m",
      participants: "21.8K",
      color: "#00aae4",
      bgColor: "from-[#00aae4]/20 to-[#00aae4]/5",
      borderColor: "border-[#00aae4]/30",
    },
  ]

  const handleParticipate = (lottery: any) => {
    alert(
      `🎯 Participando en ${lottery.fullName}!\nPremio: ${lottery.prize} (${lottery.prizeUSD})\nTiempo restante: ${lottery.timeLeft}`,
    )
  }

  return (
    <div className="mx-2 sm:mx-4 mt-4 mb-4 sm:mt-6 sm:mb-6">
      <Card className="bg-gradient-to-br from-[#030303] via-[#713d36] to-[#030303] border-[#c9242b]/30 shadow-2xl shadow-[#c9242b]/20 rounded-2xl overflow-hidden">
        <CardHeader className="text-center pb-3 sm:pb-4 px-3 sm:px-6">
          <CardTitle className="text-xl sm:text-2xl font-bold bg-gradient-to-r from-[#c9242b] to-[#9d3030] bg-clip-text text-transparent">
            Sorteos Diarios
          </CardTitle>
          <p className="text-gray-400 text-xs sm:text-sm">Múltiples oportunidades cada día</p>
        </CardHeader>
        <CardContent className="space-y-3 sm:space-y-4 px-3 sm:px-6 pb-4 sm:pb-6">
          {lotteries.map((lottery, index) => (
            <div
              key={index}
              className={`relative bg-gradient-to-r ${lottery.bgColor} border ${lottery.borderColor} rounded-xl p-3 sm:p-4 transition-all duration-300 hover:scale-[1.02] hover:shadow-lg`}
              style={{ boxShadow: `0 4px 20px ${lottery.color}20` }}
            >
              {/* Efecto de brillo sutil */}
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent rounded-xl"></div>

              <div className="relative flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 sm:gap-0">
                <div className="flex items-center gap-3 sm:gap-4">
                  <div
                    className="w-10 h-10 sm:w-12 sm:h-12 rounded-full flex items-center justify-center text-white font-bold text-sm sm:text-lg shadow-lg flex-shrink-0"
                    style={{
                      background: `linear-gradient(135deg, ${lottery.color}, ${lottery.color}dd)`,
                      boxShadow: `0 0 20px ${lottery.color}40`,
                    }}
                  >
                    {lottery.name}
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="font-bold text-white text-base sm:text-lg truncate">{lottery.fullName}</p>
                    <div className="flex items-center gap-2 sm:gap-3 text-xs sm:text-sm text-gray-300">
                      <div className="flex items-center gap-1">
                        <Clock className="h-3 w-3 flex-shrink-0" />
                        <span className="whitespace-nowrap">{lottery.timeLeft}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Users className="h-3 w-3 flex-shrink-0" />
                        <span className="whitespace-nowrap">{lottery.participants}</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between sm:flex-col sm:items-end sm:text-right">
                  <div className="sm:mb-2">
                    <p className="font-bold text-lg sm:text-xl" style={{ color: lottery.color }}>
                      {lottery.prize}
                    </p>
                    <p className="text-xs sm:text-sm text-gray-400">{lottery.prizeUSD}</p>
                  </div>
                  <Button
                    onClick={() => handleParticipate(lottery)}
                    size="sm"
                    className="text-white font-semibold px-3 py-2 sm:px-4 rounded-lg transition-all duration-300 hover:scale-105 text-xs sm:text-sm whitespace-nowrap"
                    style={{
                      background: `linear-gradient(135deg, ${lottery.color}, ${lottery.color}cc)`,
                      boxShadow: `0 4px 15px ${lottery.color}30`,
                    }}
                  >
                    <TrendingUp className="h-3 w-3 sm:h-4 sm:w-4 mr-1" />
                    Participar
                  </Button>
                </div>
              </div>
            </div>
          ))}

          <div className="mt-4 sm:mt-6 grid grid-cols-3 gap-2 sm:gap-3">
            <div className="text-center bg-[#030303]/50 border border-[#c9242b]/20 rounded-xl p-2 sm:p-3">
              <p className="text-xs text-gray-400">Total Premios Hoy</p>
              <p className="text-sm sm:text-lg font-bold text-[#c9242b]">$210.8K</p>
            </div>
            <div className="text-center bg-[#030303]/50 border border-[#9d3030]/20 rounded-xl p-2 sm:p-3">
              <p className="text-xs text-gray-400">Participantes</p>
              <p className="text-sm sm:text-lg font-bold text-[#9d3030]">77.5K</p>
            </div>
            <div className="text-center bg-[#030303]/50 border border-[#713d36]/20 rounded-xl p-2 sm:p-3">
              <p className="text-xs text-gray-400">Ganadores</p>
              <p className="text-sm sm:text-lg font-bold text-[#713d36]">2.1K</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
