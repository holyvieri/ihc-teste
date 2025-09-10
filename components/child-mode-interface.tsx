"use client"

import type React from "react"

import { useState, useRef } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ArrowLeft, Volume2, Sun, Moon, CheckCircle2, Coffee, Gamepad2, BookOpen, Bath, Clock } from "lucide-react"

interface RoutineCard {
  id: string
  title: string
  icon: React.ReactNode
  color: string
  completed: boolean
  audioText: string
}

interface ChildModeInterfaceProps {
  onExitChildMode: () => void
}

export function ChildModeInterface({ onExitChildMode }: ChildModeInterfaceProps) {
  const [timeOfDay, setTimeOfDay] = useState<"morning" | "evening">("morning")
  const [routineCards, setRoutineCards] = useState<RoutineCard[]>([
    {
      id: "1",
      title: "Café da Manhã",
      icon: <Coffee className="w-8 h-8" />,
      color: "bg-orange-100 border-orange-300 text-orange-700",
      completed: false,
      audioText: "Hora do café da manhã! Vamos comer algo gostoso.",
    },
    {
      id: "2",
      title: "Escovar Dentes",
      icon: <Bath className="w-8 h-8" />,
      color: "bg-blue-100 border-blue-300 text-blue-700",
      completed: false,
      audioText: "Vamos escovar os dentes para ficarem limpinhos!",
    },
    {
      id: "3",
      title: "Brincar",
      icon: <Gamepad2 className="w-8 h-8" />,
      color: "bg-green-100 border-green-300 text-green-700",
      completed: false,
      audioText: "Hora de brincar e se divertir!",
    },
    {
      id: "4",
      title: "Ler História",
      icon: <BookOpen className="w-8 h-8" />,
      color: "bg-purple-100 border-purple-300 text-purple-700",
      completed: false,
      audioText: "Vamos ler uma história bem legal!",
    },
  ])

  const [draggedCard, setDraggedCard] = useState<string | null>(null)
  const audioRef = useRef<HTMLAudioElement>(null)

  const playAudio = (text: string) => {
    // Simula reprodução de áudio - em produção usaria Web Speech API
    console.log(`[v0] Playing audio: ${text}`)
    if ("speechSynthesis" in window) {
      const utterance = new SpeechSynthesisUtterance(text)
      utterance.lang = "pt-BR"
      utterance.rate = 0.8
      speechSynthesis.speak(utterance)
    }
  }

  const toggleCardCompletion = (cardId: string) => {
    setRoutineCards((prev) => prev.map((card) => (card.id === cardId ? { ...card, completed: !card.completed } : card)))
  }

  const handleDragStart = (e: React.DragEvent, cardId: string) => {
    setDraggedCard(cardId)
    e.dataTransfer.effectAllowed = "move"
  }

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault()
    e.dataTransfer.dropEffect = "move"
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    if (draggedCard) {
      toggleCardCompletion(draggedCard)
      setDraggedCard(null)
    }
  }

  const completedCards = routineCards.filter((card) => card.completed)
  const pendingCards = routineCards.filter((card) => !card.completed)

  return (
    <div className="min-h-screen bg-gradient-to-br from-yellow-50 via-orange-50 to-pink-50 p-6">
      {/* Header - Child Friendly */}
      <header className="flex items-center justify-between mb-8">
        <Button
          onClick={onExitChildMode}
          variant="outline"
          className="bg-white/80 backdrop-blur-sm border-2 border-gray-300 hover:bg-white"
        >
          <ArrowLeft className="w-5 h-5 mr-2" />
          Voltar
        </Button>

        <div className="flex items-center gap-4">
          <Badge
            variant="outline"
            className={`px-6 py-3 text-lg font-bold border-2 ${
              timeOfDay === "morning"
                ? "bg-yellow-100 border-yellow-400 text-yellow-700"
                : "bg-indigo-100 border-indigo-400 text-indigo-700"
            }`}
          >
            {timeOfDay === "morning" ? (
              <>
                <Sun className="w-6 h-6 mr-2" />
                Rotina da Manhã
              </>
            ) : (
              <>
                <Moon className="w-6 h-6 mr-2" />
                Rotina da Noite
              </>
            )}
          </Badge>

          <Button
            onClick={() => setTimeOfDay(timeOfDay === "morning" ? "evening" : "morning")}
            className="bg-white border-2 border-gray-300 text-gray-700 hover:bg-gray-50 px-6 py-3"
            variant="outline"
          >
            <Clock className="w-5 h-5 mr-2" />
            Trocar Período
          </Button>
        </div>
      </header>

      <div className="grid grid-cols-3 gap-8 max-w-7xl mx-auto">
        {/* Cards Para Fazer */}
        <div className="space-y-4">
          <h2 className="text-2xl font-bold text-center text-gray-700 mb-6 bg-white/60 rounded-2xl py-4 border-2 border-gray-200">
            📋 Para Fazer
          </h2>
          <div className="space-y-4">
            {pendingCards.map((card) => (
              <Card
                key={card.id}
                draggable
                onDragStart={(e) => handleDragStart(e, card.id)}
                className={`${card.color} border-4 cursor-grab active:cursor-grabbing transform hover:scale-105 transition-all duration-200 shadow-lg hover:shadow-xl`}
              >
                <CardContent className="p-6 text-center">
                  <div className="flex flex-col items-center space-y-4">
                    <div className="p-4 bg-white/50 rounded-full">{card.icon}</div>
                    <h3 className="text-xl font-bold">{card.title}</h3>
                    <Button
                      onClick={() => playAudio(card.audioText)}
                      variant="outline"
                      size="sm"
                      className="bg-white/80 border-2 hover:bg-white"
                    >
                      <Volume2 className="w-4 h-4 mr-2" />🔊
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Quadro de Rotina - Drop Zone */}
        <div className="space-y-4">
          <h2 className="text-2xl font-bold text-center text-gray-700 mb-6 bg-white/60 rounded-2xl py-4 border-2 border-gray-200">
            🎯 Quadro de Rotina
          </h2>
          <div
            onDragOver={handleDragOver}
            onDrop={handleDrop}
            className="min-h-96 bg-white/40 border-4 border-dashed border-gray-400 rounded-3xl p-8 flex flex-col items-center justify-center text-center"
          >
            <div className="text-6xl mb-4">{timeOfDay === "morning" ? "🌅" : "🌙"}</div>
            <p className="text-xl font-semibold text-gray-600 mb-2">Arraste os cartões aqui</p>
            <p className="text-lg text-gray-500">para marcar como concluído!</p>
            {draggedCard && (
              <div className="mt-4 p-4 bg-green-100 border-2 border-green-300 rounded-xl">
                <p className="text-green-700 font-semibold">✨ Solte aqui para completar!</p>
              </div>
            )}
          </div>
        </div>

        {/* Cards Concluídos */}
        <div className="space-y-4">
          <h2 className="text-2xl font-bold text-center text-gray-700 mb-6 bg-white/60 rounded-2xl py-4 border-2 border-gray-200">
            ✅ Concluído
          </h2>
          <div className="space-y-4">
            {completedCards.map((card) => (
              <Card key={card.id} className="bg-green-100 border-4 border-green-300 opacity-75 shadow-lg">
                <CardContent className="p-6 text-center">
                  <div className="flex flex-col items-center space-y-4">
                    <div className="relative">
                      <div className="p-4 bg-white/50 rounded-full">{card.icon}</div>
                      <CheckCircle2 className="w-8 h-8 text-green-600 absolute -top-2 -right-2 bg-white rounded-full" />
                    </div>
                    <h3 className="text-xl font-bold text-green-700">{card.title}</h3>
                    <Badge className="bg-green-200 text-green-800 border-green-400">✨ Parabéns!</Badge>
                    <Button
                      onClick={() => toggleCardCompletion(card.id)}
                      variant="outline"
                      size="sm"
                      className="bg-white/80 border-2 hover:bg-white text-green-700"
                    >
                      Desfazer
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>

      {/* Progress Indicator */}
      <div className="fixed bottom-6 left-1/2 transform -translate-x-1/2">
        <Card className="bg-white/90 backdrop-blur-sm border-2 border-gray-200 shadow-xl">
          <CardContent className="px-8 py-4">
            <div className="flex items-center gap-4">
              <span className="text-lg font-semibold text-gray-700">Progresso:</span>
              <div className="flex items-center gap-2">
                <div className="w-32 h-4 bg-gray-200 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-green-400 to-green-500 transition-all duration-500"
                    style={{ width: `${(completedCards.length / routineCards.length) * 100}%` }}
                  />
                </div>
                <span className="text-lg font-bold text-green-600">
                  {completedCards.length}/{routineCards.length}
                </span>
              </div>
              {completedCards.length === routineCards.length && (
                <Badge className="bg-yellow-100 text-yellow-700 border-yellow-300 animate-pulse">🎉 Tudo pronto!</Badge>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
