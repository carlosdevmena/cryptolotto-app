"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"
import {
  Menu,
  Headphones,
  User,
  Settings,
  LogOut,
  Wallet,
  LayoutDashboard,
  History,
  Ticket,
  MessageCircle,
} from "lucide-react"
import Image from "next/image"

export function MobileHeader() {
  const [isOpen, setIsOpen] = useState(false)
  const [showSupportModal, setShowSupportModal] = useState(false)
  const [showSendModal, setShowSendModal] = useState(false)

  const handleMenuClick = (action: string) => {
    setIsOpen(false)
    switch (action) {
      case "dashboard":
        alert(
          "🚀 Dashboard Demo - Aquí verías estadísticas detalladas, gráficos de rendimiento y análisis de tus inversiones en CryptLotto",
        )
        break
      case "wallet":
        alert(
          "💳 Wallet Demo - Conecta tu MetaMask, Trust Wallet o cualquier wallet compatible para gestionar tus criptomonedas",
        )
        break
      case "tickets":
        alert(
          "🎫 Mis Boletos Demo - Lista de todos tus boletos activos, historial de participaciones y números seleccionados",
        )
        break
      case "history":
        alert(
          "📊 Historial Demo - Registro completo de transacciones, ganancias, sorteos participados y estadísticas personales",
        )
        break
      case "settings":
        alert(
          "⚙️ Configuración Demo - Personaliza notificaciones, seguridad, preferencias de idioma y configuración de cuenta",
        )
        break
      case "logout":
        alert("😄 ¿Todavía no está terminado el desarrollo y ya quieres cerrar sesión?")
        break
    }
  }

  return (
    <>
      <div className="fixed inset-0 bg-gradient-to-br from-[#030303] via-[#713d36] to-[#464a3c] -z-10" />

      <header className="relative flex items-center justify-between p-3 mx-3 mt-2 bg-gradient-to-r from-[#030303]/80 via-[#713d36]/60 to-[#464a3c]/80 backdrop-blur-xl rounded-2xl shadow-lg border border-[#713d36]/30">
        <Sheet open={isOpen} onOpenChange={setIsOpen}>
          <SheetTrigger asChild>
            <Button
              variant="ghost"
              size="lg"
              className="text-white hover:bg-[#713d36]/30 border border-[#713d36]/50 rounded-xl h-11 w-11 transition-all duration-300 hover:scale-105 shadow-sm"
            >
              <Menu className="h-6 w-6" />
            </Button>
          </SheetTrigger>
          <SheetContent
            side="left"
            className="w-80 bg-gradient-to-b from-[#030303] to-[#713d36] border-[#713d36] text-white"
          >
            <div className="flex flex-col h-full">
              <div className="flex items-center gap-3 p-4 border-b border-[#713d36]/50">
                <div className="w-12 h-12 rounded-full bg-gradient-to-r from-[#c9242b] to-[#9d3030] flex items-center justify-center shadow-md">
                  <Image
                    src="/images/cryptlotto-logo.jpg"
                    alt="CryptLotto"
                    width={40}
                    height={40}
                    className="rounded-full"
                  />
                </div>
                <span className="text-2xl font-bold bg-gradient-to-r from-[#c9242b] to-[#9d3030] bg-clip-text text-transparent">
                  CryptLotto
                </span>
              </div>

              <nav className="flex-1 p-4">
                <div className="space-y-3">
                  <Button
                    onClick={() => handleMenuClick("dashboard")}
                    variant="ghost"
                    className="w-full justify-start text-white hover:bg-[#713d36]/50 border border-[#713d36]/30 rounded-xl h-14 text-lg transition-all duration-300 hover:scale-105"
                  >
                    <LayoutDashboard className="h-6 w-6 mr-3 text-[#c9242b]" />
                    Dashboard
                  </Button>
                  <Button
                    onClick={() => handleMenuClick("wallet")}
                    variant="ghost"
                    className="w-full justify-start text-white hover:bg-[#713d36]/50 border border-[#713d36]/30 rounded-xl h-14 text-lg transition-all duration-300 hover:scale-105"
                  >
                    <Wallet className="h-6 w-6 mr-3 text-[#9d3030]" />
                    Wallet
                  </Button>
                  <Button
                    onClick={() => handleMenuClick("tickets")}
                    variant="ghost"
                    className="w-full justify-start text-white hover:bg-[#713d36]/50 border border-[#713d36]/30 rounded-xl h-14 text-lg transition-all duration-300 hover:scale-105"
                  >
                    <Ticket className="h-6 w-6 mr-3 text-[#c9242b]" />
                    Mis Boletos
                  </Button>
                  <Button
                    onClick={() => handleMenuClick("history")}
                    variant="ghost"
                    className="w-full justify-start text-white hover:bg-[#713d36]/50 border border-[#713d36]/30 rounded-xl h-14 text-lg transition-all duration-300 hover:scale-105"
                  >
                    <History className="h-6 w-6 mr-3 text-[#9d3030]" />
                    Historial
                  </Button>
                </div>
              </nav>

              <div className="p-4 border-t border-[#713d36]/50">
                <div className="bg-gradient-to-r from-[#713d36]/30 to-[#464a3c]/30 border border-[#713d36]/30 rounded-xl p-4 mb-4">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-14 h-14 rounded-full bg-gradient-to-r from-[#c9242b] to-[#9d3030] flex items-center justify-center shadow-md">
                      <User className="h-7 w-7 text-white" />
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <p className="font-semibold text-white text-lg">Juan Pérez</p>
                        <div className="relative">
                          <svg className="h-5 w-5 text-green-500" fill="currentColor" viewBox="0 0 24 24">
                            <path d="M12 2l2.4 7.2h7.6l-6 4.8 2.4 7.2-6-4.8-6 4.8 2.4-7.2-6-4.8h7.6z" />
                          </svg>
                          <svg className="absolute inset-0 h-5 w-5 text-white" fill="currentColor" viewBox="0 0 24 24">
                            <path
                              d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"
                              transform="scale(0.6) translate(4, 4)"
                            />
                          </svg>
                        </div>
                      </div>
                      <p className="text-sm text-gray-300">ID: #CL789456123</p>
                      <p className="text-sm text-gray-400">juan@email.com</p>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Button
                      onClick={() => handleMenuClick("settings")}
                      variant="ghost"
                      size="sm"
                      className="w-full justify-start text-white hover:bg-[#713d36]/50 rounded-xl h-10"
                    >
                      <Settings className="h-4 w-4 mr-2" />
                      Configuración
                    </Button>
                    <Button
                      onClick={() => handleMenuClick("logout")}
                      variant="ghost"
                      size="sm"
                      className="w-full justify-start text-white hover:bg-red-500/20 rounded-xl h-10"
                    >
                      <LogOut className="h-4 w-4 mr-2" />
                      Cerrar Sesión
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </SheetContent>
        </Sheet>

        <div className="flex gap-2">
          <Button
            onClick={() => handleMenuClick("dashboard")}
            variant="outline"
            size="lg"
            className="border-[#c9242b]/50 text-white bg-gradient-to-r from-[#c9242b]/20 to-[#9d3030]/20 hover:from-[#c9242b]/30 hover:to-[#9d3030]/30 backdrop-blur-sm rounded-xl px-4 md:px-8 h-11 text-base md:text-lg transition-all duration-300 hover:scale-105 shadow-sm"
          >
            <LayoutDashboard className="h-4 w-4 md:h-5 md:w-5 mr-1 md:mr-2 text-[#c9242b]" />
            <span className="hidden sm:inline">Dashboard</span>
          </Button>
          <Button
            onClick={() => handleMenuClick("wallet")}
            variant="outline"
            size="lg"
            className="border-[#9d3030]/50 text-white bg-gradient-to-r from-[#9d3030]/20 to-[#713d36]/20 hover:from-[#9d3030]/30 hover:to-[#713d36]/30 backdrop-blur-sm rounded-xl px-4 md:px-8 h-11 text-base md:text-lg transition-all duration-300 hover:scale-105 shadow-sm"
          >
            <Wallet className="h-4 w-4 md:h-5 md:w-5 mr-1 md:mr-2 text-[#9d3030]" />
            <span className="hidden sm:inline">Wallet</span>
          </Button>
        </div>

        <div className="flex gap-2">
          <Button
            onClick={() => setShowSupportModal(true)}
            variant="ghost"
            size="lg"
            className="text-white hover:bg-[#713d36]/30 border border-[#713d36]/50 rounded-xl h-11 w-11 transition-all duration-300 hover:scale-105 shadow-sm"
          >
            <Headphones className="h-5 w-5 text-[#c9242b]" />
          </Button>
          <Button
            onClick={() => setShowSendModal(true)}
            variant="ghost"
            size="lg"
            className="text-white hover:bg-[#713d36]/30 border border-[#713d36]/50 rounded-xl h-11 w-11 transition-all duration-300 hover:scale-105 shadow-sm"
          >
            <svg className="h-5 w-5 text-[#9d3030]" fill="currentColor" viewBox="0 0 24 24">
              <path d="M18.5 4.5C18.5 3.67 17.83 3 17 3s-1.5.67-1.5 1.5V11h-1V2.5C14.5 1.67 13.83 1 13 1s-1.5.67-1.5 1.5V11h-1V3.5C10.5 2.67 9.83 2 9 2s-1.5.67-1.5 1.5V11h-1V5.5C6.5 4.67 5.83 4 5 4s-1.5.67-1.5 1.5v10.15c0 .83.67 1.5 1.5 1.5.35 0 .69-.12.96-.35L12 13.5l6.04 3.3c.27.23.61.35.96.35.83 0 1.5-.67 1.5-1.5V4.5z" />
            </svg>
          </Button>
        </div>
      </header>

      {showSupportModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-gradient-to-b from-[#030303] to-[#713d36] border border-[#713d36] rounded-2xl p-6 max-w-md w-full shadow-xl">
            <div className="text-center">
              <MessageCircle className="h-16 w-16 text-[#c9242b] mx-auto mb-4" />
              <h3 className="text-xl font-bold text-white mb-2">Soporte 24/7</h3>
              <p className="text-gray-300 mb-4">
                Nuestro equipo está disponible para ayudarte con cualquier consulta sobre CryptLotto
              </p>
              <div className="space-y-2">
                <Button className="w-full bg-[#c9242b] hover:bg-[#9d3030] text-white rounded-xl">Chat en Vivo</Button>
                <Button variant="outline" className="w-full border-[#713d36] text-white rounded-xl bg-transparent">
                  Email: soporte@cryptlotto.com
                </Button>
              </div>
            </div>
            <Button
              onClick={() => setShowSupportModal(false)}
              variant="ghost"
              className="w-full mt-4 text-gray-400 hover:text-white"
            >
              Cerrar
            </Button>
          </div>
        </div>
      )}

      {showSendModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-gradient-to-b from-[#030303] to-[#713d36] border border-[#713d36] rounded-2xl p-6 max-w-md w-full shadow-xl">
            <div className="text-center">
              <div className="h-16 w-16 bg-gradient-to-r from-[#c9242b] to-[#9d3030] rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="h-8 w-8 text-white" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M18.5 4.5C18.5 3.67 17.83 3 17 3s-1.5.67-1.5 1.5V11h-1V2.5C14.5 1.67 13.83 1 13 1s-1.5.67-1.5 1.5V11h-1V3.5C10.5 2.67 9.83 2 9 2s-1.5.67-1.5 1.5V11h-1V5.5C6.5 4.67 5.83 4 5 4s-1.5.67-1.5 1.5v10.15c0 .83.67 1.5 1.5 1.5.35 0 .69-.12.96-.35L12 13.5l6.04 3.3c.27.23.61.35.96.35.83 0 1.5-.67 1.5-1.5V4.5z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-white mb-2">Enviar Criptomonedas</h3>
              <p className="text-gray-300 mb-4">Transfiere tus ganancias o fondos de manera rápida y segura</p>
              <div className="space-y-2">
                <Button className="w-full bg-[#c9242b] hover:bg-[#9d3030] text-white rounded-xl">
                  Enviar a Wallet Externa
                </Button>
                <Button variant="outline" className="w-full border-[#713d36] text-white rounded-xl bg-transparent">
                  Intercambio Interno
                </Button>
              </div>
            </div>
            <Button
              onClick={() => setShowSendModal(false)}
              variant="ghost"
              className="w-full mt-4 text-gray-400 hover:text-white"
            >
              Cerrar
            </Button>
          </div>
        </div>
      )}
    </>
  )
}
