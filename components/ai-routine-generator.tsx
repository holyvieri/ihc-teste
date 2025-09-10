"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Loader2, Wand2, Edit3, Save, Plus, Trash2, Clock, Star } from "lucide-react"
import { generateText } from "ai"
import { openai } from "@ai-sdk/openai"

interface RoutineItem {
  id: string
  time: string
  activity: string
  description: string
  icon: string
  color: string
}

export function AIRoutineGenerator() {
  const [prompt, setPrompt] = useState("")
  const [isGenerating, setIsGenerating] = useState(false)
  const [generatedRoutine, setGeneratedRoutine] = useState<RoutineItem[]>([])
  const [isEditing, setIsEditing] = useState(false)
  const [editingItem, setEditingItem] = useState<string | null>(null)

  const generateRoutine = async () => {
    if (!prompt.trim()) return

    setIsGenerating(true)
    try {
      const { text } = await generateText({
        model: openai("gpt-4o-mini"),
        prompt: `
          Você é um especialista em desenvolvimento de rotinas para crianças com TEA (Transtorno do Espectro Autista).
          
          Baseado na seguinte descrição dos pais: "${prompt}"
          
          Crie uma rotina diária estruturada com 6-8 atividades. Para cada atividade, forneça:
          - Horário sugerido
          - Nome da atividade
          - Breve descrição (máximo 2 linhas)
          - Emoji representativo
          - Cor sugerida (em formato hex)
          
          Considere:
          - Previsibilidade e estrutura são essenciais para crianças com TEA
          - Atividades devem ser claras e específicas
          - Incluir momentos de transição e pausas
          - Adaptar para necessidades sensoriais
          
          Responda APENAS em formato JSON válido:
          [
            {
              "time": "07:00",
              "activity": "Despertar",
              "description": "Acordar com música suave e luz gradual",
              "icon": "🌅",
              "color": "#fbbf24"
            }
          ]
        `,
      })

      const routine = JSON.parse(text)
      const routineWithIds = routine.map((item: any, index: number) => ({
        ...item,
        id: `item-${index}`,
      }))

      setGeneratedRoutine(routineWithIds)
    } catch (error) {
      console.error("Erro ao gerar rotina:", error)
    } finally {
      setIsGenerating(false)
    }
  }

  const updateRoutineItem = (id: string, field: string, value: string) => {
    setGeneratedRoutine((prev) => prev.map((item) => (item.id === id ? { ...item, [field]: value } : item)))
  }

  const addNewItem = () => {
    const newItem: RoutineItem = {
      id: `item-${Date.now()}`,
      time: "12:00",
      activity: "Nova Atividade",
      description: "Descrição da atividade",
      icon: "⭐",
      color: "#6366f1",
    }
    setGeneratedRoutine((prev) => [...prev, newItem])
    setEditingItem(newItem.id)
  }

  const removeItem = (id: string) => {
    setGeneratedRoutine((prev) => prev.filter((item) => item.id !== id))
  }

  const saveRoutine = () => {
    // Aqui você salvaria a rotina no banco de dados
    console.log("Rotina salva:", generatedRoutine)
    setIsEditing(false)
    setEditingItem(null)
  }

  return (
    <div className="space-y-6">
      {/* Gerador de Prompt */}
      <Card className="bg-gradient-to-r from-blue-50 to-indigo-50 border-blue-200">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Wand2 className="w-5 h-5 text-blue-600" />
            Gerador de Rotina com IA
          </CardTitle>
          <CardDescription>
            Descreva as necessidades, preferências e características da criança para gerar uma rotina personalizada
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <Textarea
            placeholder="Ex: Minha filha de 6 anos tem TEA, gosta de música, tem dificuldade com transições, precisa de uma rotina matinal estruturada para dias de escola, é sensível a ruídos altos..."
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            className="min-h-[100px] bg-white"
          />
          <Button
            onClick={generateRoutine}
            disabled={isGenerating || !prompt.trim()}
            className="w-full bg-blue-600 hover:bg-blue-700"
          >
            {isGenerating ? (
              <>
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                Gerando Rotina...
              </>
            ) : (
              <>
                <Wand2 className="w-4 h-4 mr-2" />
                Gerar Rotina com IA
              </>
            )}
          </Button>
        </CardContent>
      </Card>

      {/* Rotina Gerada */}
      {generatedRoutine.length > 0 && (
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="flex items-center gap-2">
                  <Star className="w-5 h-5 text-yellow-500" />
                  Rotina Personalizada
                </CardTitle>
                <CardDescription>
                  Rotina gerada pela IA - você pode editar qualquer item conforme necessário
                </CardDescription>
              </div>
              <div className="flex gap-2">
                <Button variant="outline" size="sm" onClick={() => setIsEditing(!isEditing)}>
                  <Edit3 className="w-4 h-4 mr-2" />
                  {isEditing ? "Cancelar" : "Editar"}
                </Button>
                {isEditing && (
                  <Button size="sm" onClick={saveRoutine}>
                    <Save className="w-4 h-4 mr-2" />
                    Salvar
                  </Button>
                )}
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="grid gap-4">
              {generatedRoutine.map((item) => (
                <div
                  key={item.id}
                  className="flex items-center gap-4 p-4 rounded-lg border bg-card hover:bg-accent/50 transition-colors"
                  style={{ borderLeftColor: item.color, borderLeftWidth: "4px" }}
                >
                  <div className="text-2xl">{item.icon}</div>

                  <div className="flex items-center gap-2 min-w-[80px]">
                    <Clock className="w-4 h-4 text-muted-foreground" />
                    {isEditing && editingItem === item.id ? (
                      <Input
                        value={item.time}
                        onChange={(e) => updateRoutineItem(item.id, "time", e.target.value)}
                        className="w-20 h-8"
                      />
                    ) : (
                      <Badge variant="outline" className="font-mono">
                        {item.time}
                      </Badge>
                    )}
                  </div>

                  <div className="flex-1 space-y-1">
                    {isEditing && editingItem === item.id ? (
                      <div className="space-y-2">
                        <Input
                          value={item.activity}
                          onChange={(e) => updateRoutineItem(item.id, "activity", e.target.value)}
                          className="font-semibold"
                        />
                        <Textarea
                          value={item.description}
                          onChange={(e) => updateRoutineItem(item.id, "description", e.target.value)}
                          className="min-h-[60px]"
                        />
                      </div>
                    ) : (
                      <>
                        <h4 className="font-semibold">{item.activity}</h4>
                        <p className="text-sm text-muted-foreground">{item.description}</p>
                      </>
                    )}
                  </div>

                  {isEditing && (
                    <div className="flex gap-2">
                      <Button
                        size="sm"
                        variant="ghost"
                        onClick={() => setEditingItem(editingItem === item.id ? null : item.id)}
                      >
                        <Edit3 className="w-4 h-4" />
                      </Button>
                      <Button
                        size="sm"
                        variant="ghost"
                        onClick={() => removeItem(item.id)}
                        className="text-red-500 hover:text-red-700"
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  )}
                </div>
              ))}

              {isEditing && (
                <Button variant="dashed" onClick={addNewItem} className="w-full border-dashed border-2 py-8">
                  <Plus className="w-4 h-4 mr-2" />
                  Adicionar Nova Atividade
                </Button>
              )}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
