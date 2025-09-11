"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Play, Trophy, Ticket, Shuffle, X, Dice1, Star } from "lucide-react"
import { useState } from "react"

export function ActionButtons() {
  const [showPlayModal, setShowPlayModal] = useState(false)
  const [showPrizesModal, setShowPrizesModal] = useState(false)
  const [showTicketsModal, setShowTicketsModal] = useState(false)
  const [showGenerateModal, setShowGenerateModal] = useState(false)
  const [generatedNumbers, setGeneratedNumbers] = useState<number[]>([])

  const generateRandomNumbers = () => {
    const numbers = []
    while (numbers.length < 6) {
      const num = Math.floor(Math.random() * 60) + 1
      if (!numbers.includes(num)) {
        numbers.push(num)
      }
    }
    setGeneratedNumbers(numbers.sort((a, b) => a - b))
  }

  const availableLotteries = [
    { name: "CryptLotto Clásico", prize: "$2.8M USDC", time: "2h 15m", participants: "125K", color: "#c9242b" },
    { name: "Bitcoin Mega", prize: "45.2 BTC", time: "5h 30m", participants: "89K", color: "#f7931a" },
    { name: "Ethereum Power", prize: "1,247 ETH", time: "1d 3h", participants: "156K", color: "#627eea" },
    { name: "Super Balota", prize: "$5.6M USDT", time: "3d 12h", participants: "234K", color: "#00d4aa" },
  ]

  const prizeTable = [
    { match: "6 números + Super Balota", prize: "$2,847,500 USDC", odds: "1 en 292,201,338" },
    { match: "6 números", prize: "$1,000,000 USDC", odds: "1 en 11,688,054" },
    { match: "5 números + Super Balota", prize: "$50,000 USDC", odds: "1 en 913,129" },
    { match: "5 números", prize: "$100 USDC", odds: "1 en 36,525" },
    { match: "4 números + Super Balota", prize: "$100 USDC", odds: "1 en 14,494" },
    { match: "4 números", prize: "$7 USDC", odds: "1 en 580" },
  ]

  const myTickets = [
    {
      id: "CL-789456",
      numbers: [7, 15, 23, 31, 42, 55],
      superBall: 8,
      lottery: "CryptLotto Clásico",
      date: "23 Ago 2025",
    },
    { id: "CL-789457", numbers: [12, 18, 27, 34, 49, 58], superBall: 3, lottery: "Bitcoin Mega", date: "23 Ago 2025" },
    { id: "CL-789458", numbers: [5, 11, 19, 28, 37, 51], superBall: 9, lottery: "Ethereum Power", date: "22 Ago 2025" },
  ]

  return (
    <>
      <div className="grid grid-cols-2 gap-3 mx-4 mt-6">
        <Button
          onClick={() => setShowPlayModal(true)}
          className="h-14 sm:h-16 bg-gradient-to-r from-[#c9242b] to-[#9d3030] hover:from-[#9d3030] hover:to-[#713d36] text-white font-semibold rounded-xl transition-all duration-300 hover:scale-105 shadow-lg shadow-[#c9242b]/30"
        >
          <Play className="h-5 w-5 sm:h-6 sm:w-6 mr-1 sm:mr-2 text-white" />
          <span className="text-sm sm:text-lg">Jugar</span>
        </Button>

        <Button
          onClick={() => setShowPrizesModal(true)}
          variant="outline"
          className="h-14 sm:h-16 border-[#f7931a]/30 text-white bg-gradient-to-r from-[#f7931a]/10 to-[#f7931a]/5 hover:from-[#f7931a]/20 hover:to-[#f7931a]/10 rounded-xl transition-all duration-300 hover:scale-105 shadow-lg shadow-[#f7931a]/20"
        >
          <Trophy className="h-5 w-5 sm:h-6 sm:w-6 mr-1 sm:mr-2 text-[#f7931a]" />
          <span className="text-xs sm:text-lg leading-tight">
            Tabla
            <br className="sm:hidden" />
            Premios
          </span>
        </Button>

        <Button
          onClick={() => setShowTicketsModal(true)}
          variant="outline"
          className="h-14 sm:h-16 border-[#627eea]/30 text-white bg-gradient-to-r from-[#627eea]/10 to-[#627eea]/5 hover:from-[#627eea]/20 hover:to-[#627eea]/10 rounded-xl transition-all duration-300 hover:scale-105 shadow-lg shadow-[#627eea]/20"
        >
          <Ticket className="h-5 w-5 sm:h-6 sm:w-6 mr-1 sm:mr-2 text-[#627eea]" />
          <span className="text-xs sm:text-lg leading-tight">
            Mis
            <br className="sm:hidden" />
            Boletos
          </span>
        </Button>

        <Button
          onClick={() => setShowGenerateModal(true)}
          variant="outline"
          className="h-14 sm:h-16 border-[#00d4aa]/30 text-white bg-gradient-to-r from-[#00d4aa]/10 to-[#00d4aa]/5 hover:from-[#00d4aa]/20 hover:to-[#00d4aa]/10 rounded-xl transition-all duration-300 hover:scale-105 shadow-lg shadow-[#00d4aa]/20"
        >
          <Shuffle className="h-5 w-5 sm:h-6 sm:w-6 mr-1 sm:mr-2 text-[#00d4aa]" />
          <span className="text-xs sm:text-lg leading-tight">
            Generar
            <br className="sm:hidden" />
            Números
          </span>
        </Button>
      </div>

      {showPlayModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-gradient-to-b from-[#030303] to-[#713d36] border border-[#c9242b]/30 rounded-2xl p-6 max-w-md w-full max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-2xl font-bold text-white">Sorteos Disponibles</h3>
              <Button
                onClick={() => setShowPlayModal(false)}
                variant="ghost"
                size="sm"
                className="text-gray-400 hover:text-white"
              >
                <X className="h-5 w-5" />
              </Button>
            </div>

            <div className="space-y-4">
              {availableLotteries.map((lottery, index) => (
                <Card key={index} className="bg-gradient-to-r from-[#030303] to-[#713d36] border border-gray-600/30">
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="font-semibold text-white">{lottery.name}</h4>
                      <div className="w-4 h-4 rounded-full" style={{ backgroundColor: lottery.color }}></div>
                    </div>
                    <div className="grid grid-cols-3 gap-2 text-sm">
                      <div>
                        <p className="text-gray-400">Premio</p>
                        <p className="font-semibold" style={{ color: lottery.color }}>
                          {lottery.prize}
                        </p>
                      </div>
                      <div>
                        <p className="text-gray-400">Tiempo</p>
                        <p className="text-white">{lottery.time}</p>
                      </div>
                      <div>
                        <p className="text-gray-400">Jugadores</p>
                        <p className="text-white">{lottery.participants}</p>
                      </div>
                    </div>
                    <Button
                      className="w-full mt-3 text-white rounded-xl"
                      style={{ backgroundColor: lottery.color }}
                      onClick={() => {
                        setShowPlayModal(false)
                        alert(`🎮 Redirigiendo a ${lottery.name}...`)
                      }}
                    >
                      Jugar Ahora
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      )}

      {showPrizesModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-gradient-to-b from-[#030303] to-[#713d36] border border-[#c9242b]/30 rounded-2xl p-6 max-w-lg w-full max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-2">
                <Trophy className="h-6 w-6 text-[#f7931a]" />
                <h3 className="text-2xl font-bold text-white">Tabla de Premios</h3>
              </div>
              <Button
                onClick={() => setShowPrizesModal(false)}
                variant="ghost"
                size="sm"
                className="text-gray-400 hover:text-white"
              >
                <X className="h-5 w-5" />
              </Button>
            </div>

            <div className="space-y-3">
              {prizeTable.map((prize, index) => (
                <div
                  key={index}
                  className="bg-gradient-to-r from-[#030303] to-[#713d36] border border-gray-600/30 rounded-xl p-4"
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-semibold text-white">{prize.match}</span>
                    <Star className="h-4 w-4 text-[#f7931a]" />
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-[#c9242b] font-semibold">{prize.prize}</span>
                    <span className="text-gray-400">{prize.odds}</span>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-6 p-4 bg-[#c9242b]/10 border border-[#c9242b]/20 rounded-xl">
              <p className="text-sm text-gray-300 text-center">
                Los premios se pagan en la criptomoneda del sorteo correspondiente
              </p>
            </div>
          </div>
        </div>
      )}

      {showTicketsModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-gradient-to-b from-[#030303] to-[#713d36] border border-[#c9242b]/30 rounded-2xl p-6 max-w-lg w-full max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-2">
                <Ticket className="h-6 w-6 text-[#627eea]" />
                <h3 className="text-2xl font-bold text-white">Mis Boletos</h3>
              </div>
              <Button
                onClick={() => setShowTicketsModal(false)}
                variant="ghost"
                size="sm"
                className="text-gray-400 hover:text-white"
              >
                <X className="h-5 w-5" />
              </Button>
            </div>

            <div className="space-y-4">
              {myTickets.map((ticket, index) => (
                <Card key={index} className="bg-gradient-to-r from-[#030303] to-[#713d36] border border-gray-600/30">
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between mb-3">
                      <span className="font-semibold text-white">{ticket.id}</span>
                      <span className="text-sm text-gray-400">{ticket.date}</span>
                    </div>
                    <p className="text-sm text-[#627eea] mb-2">{ticket.lottery}</p>

                    <div className="flex justify-center gap-2 mb-3">
                      {ticket.numbers.map((number, numIndex) => (
                        <div
                          key={numIndex}
                          className="w-8 h-8 rounded-full bg-gradient-to-r from-[#c9242b] to-[#9d3030] flex items-center justify-center text-white text-sm font-bold"
                        >
                          {number}
                        </div>
                      ))}
                    </div>

                    <div className="flex justify-center">
                      <div className="w-10 h-10 rounded-full bg-gradient-to-r from-[#f7931a] to-[#e6820e] flex items-center justify-center text-white font-bold">
                        {ticket.superBall}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            <Button
              className="w-full mt-6 bg-[#627eea] hover:bg-[#4c63d2] text-white rounded-xl"
              onClick={() => {
                setShowTicketsModal(false)
                alert("🎫 Redirigiendo a comprar más boletos...")
              }}
            >
              Comprar Más Boletos
            </Button>
          </div>
        </div>
      )}

      {showGenerateModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-gradient-to-b from-[#030303] to-[#713d36] border border-[#c9242b]/30 rounded-2xl p-6 max-w-md w-full">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-2">
                <Shuffle className="h-6 w-6 text-[#00d4aa]" />
                <h3 className="text-2xl font-bold text-white">Generar Números</h3>
              </div>
              <Button
                onClick={() => setShowGenerateModal(false)}
                variant="ghost"
                size="sm"
                className="text-gray-400 hover:text-white"
              >
                <X className="h-5 w-5" />
              </Button>
            </div>

            <div className="text-center mb-6">
              <p className="text-gray-300 mb-4">Genera números aleatorios para tu próximo boleto</p>

              {generatedNumbers.length > 0 && (
                <div className="mb-6">
                  <p className="text-sm text-[#00d4aa] mb-3">Números Generados:</p>
                  <div className="flex justify-center gap-2 mb-3">
                    {generatedNumbers.map((number, index) => (
                      <div
                        key={index}
                        className="w-10 h-10 rounded-full bg-gradient-to-r from-[#00d4aa] to-[#00b894] flex items-center justify-center text-white font-bold animate-bounce"
                        style={{ animationDelay: `${index * 100}ms` }}
                      >
                        {number}
                      </div>
                    ))}
                  </div>
                  <div className="w-12 h-12 rounded-full bg-gradient-to-r from-[#c9242b] to-[#9d3030] flex items-center justify-center text-white font-bold mx-auto">
                    {Math.floor(Math.random() * 10) + 1}
                  </div>
                </div>
              )}

              <Button
                onClick={generateRandomNumbers}
                className="w-full bg-gradient-to-r from-[#00d4aa] to-[#00b894] hover:from-[#00b894] hover:to-[#00a085] text-white font-semibold py-3 rounded-xl mb-4"
              >
                <Dice1 className="h-5 w-5 mr-2" />
                Generar Números Aleatorios
              </Button>

              {generatedNumbers.length > 0 && (
                <Button
                  onClick={() => {
                    setShowGenerateModal(false)
                    alert("🎲 Números guardados! Redirigiendo a comprar boleto...")
                  }}
                  className="w-full bg-[#c9242b] hover:bg-[#9d3030] text-white rounded-xl"
                >
                  Usar Estos Números
                </Button>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  )
}
