"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Trophy, Sparkles, Clock } from "lucide-react"
import { useState, useEffect } from "react"

export function LotteryResults() {
  const lastDrawNumbers = [7, 23, 31, 42, 55, 61]
  const superBallNumber = 8
  const [animate, setAnimate] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => setAnimate(true), 500)
    return () => clearTimeout(timer)
  }, [])

  return (
    <div className="mx-4 mt-6">
      <Card className="bg-gradient-to-br from-[#030303] via-[#713d36] to-[#030303] border-[#c9242b]/30 shadow-2xl shadow-[#c9242b]/20 rounded-2xl overflow-hidden relative">
        {/* Efectos de fondo animados */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#c9242b]/5 via-transparent to-[#9d3030]/5 animate-pulse"></div>
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-[#c9242b] to-transparent animate-pulse"></div>

        <CardHeader className="relative">
          <div className="flex items-center justify-center gap-3 mb-2">
            <Trophy className="h-8 w-8 text-[#c9242b] animate-bounce" />
            <CardTitle className="text-center text-2xl font-bold bg-gradient-to-r from-[#c9242b] to-[#9d3030] bg-clip-text text-transparent">
              Resultados Último Sorteo
            </CardTitle>
            <Trophy className="h-8 w-8 text-[#c9242b] animate-bounce" style={{ animationDelay: "0.5s" }} />
          </div>

          <div className="flex items-center justify-center gap-2">
            <Sparkles className="h-5 w-5 text-[#9d3030] animate-spin" />
            <p className="text-center text-lg font-semibold text-[#9d3030]">Super Balota</p>
            <Sparkles className="h-5 w-5 text-[#9d3030] animate-spin" style={{ animationDelay: "1s" }} />
          </div>

          <div className="flex items-center justify-center gap-2 mt-2">
            <Clock className="h-4 w-4 text-gray-400" />
            <p className="text-sm text-gray-400">Sorteo #2024-001 • 23 Ago 2025 • 8:00 PM</p>
          </div>
        </CardHeader>

        <CardContent className="relative">
          {/* Números principales con animaciones */}
          <div className="flex justify-center gap-3 mb-8">
            {lastDrawNumbers.map((number, index) => (
              <div
                key={index}
                className={`relative w-14 h-14 rounded-full flex items-center justify-center font-bold text-lg transition-all duration-1000 transform ${
                  animate ? "scale-100 rotate-0" : "scale-0 rotate-180"
                }`}
                style={{
                  transitionDelay: `${index * 200}ms`,
                  background: `linear-gradient(135deg, ${
                    index % 3 === 0 ? "#c9242b, #9d3030" : index % 3 === 1 ? "#9d3030, #713d36" : "#713d36, #464a3c"
                  })`,
                  boxShadow: `0 0 20px ${index % 3 === 0 ? "#c9242b40" : index % 3 === 1 ? "#9d303040" : "#713d3640"}`,
                }}
              >
                <span className="text-white relative z-10">{number}</span>

                {/* Efecto de brillo */}
                <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-white/20 to-transparent opacity-50"></div>

                {/* Anillo exterior animado */}
                <div className="absolute -inset-1 rounded-full border-2 border-[#c9242b]/30 animate-ping"></div>
              </div>
            ))}
          </div>

          {/* Super Balota con efectos especiales */}
          <div className="flex flex-col items-center">
            <p className="text-sm font-semibold text-[#c9242b] mb-3 animate-pulse">SUPER BALOTA</p>

            <div className="relative">
              <div
                className={`w-20 h-20 rounded-full flex items-center justify-center font-bold text-2xl transition-all duration-1500 transform ${
                  animate ? "scale-100 rotate-0" : "scale-0 rotate-360"
                }`}
                style={{
                  background: "linear-gradient(135deg, #c9242b, #9d3030, #713d36)",
                  boxShadow: "0 0 40px #c9242b60, inset 0 0 20px rgba(255,255,255,0.1)",
                  transitionDelay: "1.2s",
                }}
              >
                <span className="text-white relative z-10">{superBallNumber}</span>

                {/* Efectos de brillo múltiples */}
                <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-white/30 to-transparent opacity-60"></div>
                <div className="absolute top-2 left-2 w-4 h-4 rounded-full bg-white/40 blur-sm"></div>
              </div>

              {/* Anillos concéntricos animados */}
              <div className="absolute -inset-2 rounded-full border-2 border-[#c9242b]/40 animate-ping"></div>
              <div
                className="absolute -inset-4 rounded-full border border-[#9d3030]/30 animate-ping"
                style={{ animationDelay: "0.5s" }}
              ></div>
              <div
                className="absolute -inset-6 rounded-full border border-[#713d36]/20 animate-ping"
                style={{ animationDelay: "1s" }}
              ></div>
            </div>
          </div>

          {/* Información del premio */}
          <div className="mt-8 text-center">
            <div className="bg-gradient-to-r from-[#c9242b]/10 to-[#9d3030]/10 border border-[#c9242b]/20 rounded-xl p-4">
              <p className="text-sm text-gray-300 mb-1">Premio Acumulado</p>
              <p className="text-3xl font-bold bg-gradient-to-r from-[#c9242b] to-[#9d3030] bg-clip-text text-transparent animate-pulse">
                $2,847,500 USDC
              </p>
              <p className="text-sm text-gray-400 mt-1">≈ 45.2 BTC • ≈ 12.1B COP</p>
            </div>
          </div>

          {/* Estadísticas rápidas */}
          <div className="grid grid-cols-3 gap-3 mt-6">
            <div className="text-center bg-[#030303]/50 border border-[#c9242b]/20 rounded-xl p-3">
              <p className="text-xs text-gray-400">Ganadores</p>
              <p className="text-lg font-bold text-[#c9242b]">847</p>
            </div>
            <div className="text-center bg-[#030303]/50 border border-[#9d3030]/20 rounded-xl p-3">
              <p className="text-xs text-gray-400">Boletos</p>
              <p className="text-lg font-bold text-[#9d3030]">125K</p>
            </div>
            <div className="text-center bg-[#030303]/50 border border-[#713d36]/20 rounded-xl p-3">
              <p className="text-xs text-gray-400">Próximo</p>
              <p className="text-lg font-bold text-[#713d36]">2h 15m</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
