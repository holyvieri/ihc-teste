"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Lightbulb, Target, CheckCircle, Users, Sparkles, Tablet, Settings, Home, Baby } from "lucide-react"
import { AIRoutineGenerator } from "@/components/ai-routine-generator"
import { ChildModeInterface } from "@/components/child-mode-interface"

export default function TabletPrototype() {
  const [isChildMode, setIsChildMode] = useState(false)

  if (isChildMode) {
    return <ChildModeInterface onExitChildMode={() => setIsChildMode(false)} />
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 flex">
      {/* Sidebar Navigation - Tablet Style */}
      <aside className="w-20 bg-white shadow-lg flex flex-col items-center py-6 space-y-6">
        <div className="w-12 h-12 bg-primary rounded-xl flex items-center justify-center">
          <Tablet className="w-6 h-6 text-white" />
        </div>

        <nav className="flex flex-col space-y-4">
          <Button variant="ghost" size="icon" className="w-12 h-12 rounded-xl bg-primary/10 text-primary">
            <Home className="w-5 h-5" />
          </Button>
          <Button variant="ghost" size="icon" className="w-12 h-12 rounded-xl">
            <Lightbulb className="w-5 h-5" />
          </Button>
          <Button variant="ghost" size="icon" className="w-12 h-12 rounded-xl">
            <Sparkles className="w-5 h-5" />
          </Button>
          <Button variant="ghost" size="icon" className="w-12 h-12 rounded-xl">
            <Settings className="w-5 h-5" />
          </Button>
        </nav>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 overflow-auto">
        {/* Header - Tablet Optimized */}
        <header className="bg-white/80 backdrop-blur-sm border-b px-8 py-6 sticky top-0 z-50">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-4xl font-bold text-slate-800 mb-2">RotinaTEA</h1>
              <p className="text-slate-600 text-lg">App para criação de rotinas personalizadas com IA</p>
            </div>
            <div className="flex items-center gap-4">
              <Button
                onClick={() => setIsChildMode(true)}
                className="bg-orange-500 hover:bg-orange-600 text-white px-6 py-3 rounded-xl font-semibold shadow-lg"
              >
                <Baby className="w-5 h-5 mr-2" />
                Modo Criança
              </Button>
              <Badge
                variant="secondary"
                className="bg-emerald-100 text-emerald-700 border-emerald-200 px-4 py-2 text-sm"
              >
                <Users className="w-4 h-4 mr-2" />
                Modo Pais/Responsáveis
              </Badge>
            </div>
          </div>
        </header>

        <div className="p-8 space-y-8">
          {/* Hero Section - Tablet Layout */}
          <section className="grid grid-cols-2 gap-8 items-center">
            <div>
              <Card className="bg-gradient-to-r from-emerald-500 to-teal-600 border-0 shadow-xl">
                <CardHeader className="pb-4">
                  <CardTitle className="flex items-center gap-3 text-3xl font-bold text-slate-900">
                    <Sparkles className="w-8 h-8 text-slate-900" />
                    <span className="text-slate-900">Gerador de Rotinas com IA</span>
                  </CardTitle>
                  <CardDescription className="text-slate-800 text-lg leading-relaxed">
                    Digite suas necessidades e nossa IA criará uma rotina personalizada para sua criança com TEA
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <Button className="bg-white text-emerald-600 hover:bg-emerald-50 font-semibold px-6 py-3">
                    Começar Agora
                  </Button>
                </CardContent>
              </Card>
            </div>

            <div className="bg-white rounded-2xl p-6 shadow-lg">
              <div className="aspect-video bg-gradient-to-br from-slate-100 to-slate-200 rounded-xl flex items-center justify-center">
                <div className="text-center">
                  <Tablet className="w-16 h-16 text-slate-400 mx-auto mb-4" />
                  <p className="text-slate-500 font-medium">Preview da Interface</p>
                </div>
              </div>
            </div>
          </section>

          {/* AI Generator Section - Tablet Optimized */}
          <section>
            <div className="text-center mb-8">
              <h2 className="text-3xl font-bold text-slate-800 mb-4">Crie Rotinas Inteligentes</h2>
              <p className="text-xl text-slate-600 max-w-4xl mx-auto leading-relaxed">
                Nossa IA entende as necessidades específicas de crianças com TEA e gera rotinas estruturadas que você
                pode personalizar completamente
              </p>
            </div>

            <AIRoutineGenerator />
          </section>

          {/* Process Overview - Tablet Grid */}
          <section>
            <h2 className="text-3xl font-bold text-slate-800 mb-8 text-center">Metodologia de Desenvolvimento</h2>

            <div className="grid grid-cols-3 gap-6">
              {/* Ideias & Hipóteses */}
              <Card className="col-span-1 bg-white shadow-lg border-0">
                <CardHeader className="pb-4 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-t-lg">
                  <CardTitle className="flex items-center gap-2 text-xl text-blue-800">
                    <Lightbulb className="w-6 h-6" />
                    Conceito & Pesquisa
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4 pt-6">
                  <div className="p-4 bg-blue-50 rounded-lg border border-blue-100">
                    <h4 className="font-semibold mb-2 text-blue-800">Quadro Digital Interativo</h4>
                    <p className="text-sm text-blue-700 leading-relaxed">
                      Organização de rotina com recursos visuais e auditivos personalizáveis
                    </p>
                  </div>

                  <div className="space-y-3">
                    <h4 className="font-semibold text-slate-700">Hipóteses Investigadas:</h4>
                    <div className="space-y-2">
                      <div className="flex items-center gap-2 text-sm">
                        <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                        <span>Estímulos multimodais</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm">
                        <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                        <span>Elementos de distração</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm">
                        <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                        <span>Preferências digitais</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm">
                        <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                        <span>Gamificação</span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Recomendações */}
              <Card className="col-span-1 bg-white shadow-lg border-0">
                <CardHeader className="pb-4 bg-gradient-to-r from-emerald-50 to-teal-50 rounded-t-lg">
                  <CardTitle className="flex items-center gap-2 text-xl text-emerald-800">
                    <CheckCircle className="w-6 h-6" />
                    Diretrizes GAIA
                  </CardTitle>
                </CardHeader>
                <CardContent className="pt-6">
                  <div className="grid gap-3">
                    <Badge
                      variant="outline"
                      className="justify-center py-3 border-emerald-200 text-emerald-700 bg-emerald-50"
                    >
                      G02 - Texto Claro
                    </Badge>
                    <Badge
                      variant="outline"
                      className="justify-center py-3 border-emerald-200 text-emerald-700 bg-emerald-50"
                    >
                      G05 - Customização Visual
                    </Badge>
                    <Badge
                      variant="outline"
                      className="justify-center py-3 border-emerald-200 text-emerald-700 bg-emerald-50"
                    >
                      G06 - Personalização
                    </Badge>
                    <Badge
                      variant="outline"
                      className="justify-center py-3 border-emerald-200 text-emerald-700 bg-emerald-50"
                    >
                      G09 - Sem Distrações
                    </Badge>
                    <Badge
                      variant="outline"
                      className="justify-center py-3 border-emerald-200 text-emerald-700 bg-emerald-50"
                    >
                      G010 - Interface Limpa
                    </Badge>
                  </div>
                </CardContent>
              </Card>

              {/* Implementação */}
              <Card className="col-span-1 bg-white shadow-lg border-0">
                <CardHeader className="pb-4 bg-gradient-to-r from-purple-50 to-pink-50 rounded-t-lg">
                  <CardTitle className="flex items-center gap-2 text-xl text-purple-800">
                    <Target className="w-6 h-6" />
                    Solução Final
                  </CardTitle>
                </CardHeader>
                <CardContent className="pt-6">
                  <div className="p-4 bg-purple-50 rounded-lg border border-purple-100 mb-4">
                    <h4 className="font-semibold mb-3 text-purple-800">Por que funciona?</h4>
                    <ul className="space-y-2 text-sm text-purple-700">
                      <li className="flex items-start gap-2">
                        <CheckCircle className="w-4 h-4 mt-0.5 text-purple-600" />
                        <span>Beneficia estímulos multimodais</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle className="w-4 h-4 mt-0.5 text-purple-600" />
                        <span>Garante previsibilidade</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle className="w-4 h-4 mt-0.5 text-purple-600" />
                        <span>Adaptação individual</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle className="w-4 h-4 mt-0.5 text-purple-600" />
                        <span>Feedback positivo</span>
                      </li>
                    </ul>
                  </div>

                  <div className="space-y-2">
                    <h4 className="font-semibold text-slate-700">Características:</h4>
                    <div className="space-y-1 text-sm text-slate-600">
                      <div className="flex items-center gap-2">
                        <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                        <span>Design minimalista</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                        <span>Cores sóbrias</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                        <span>Espaçamento adequado</span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </section>

          {/* Team Section */}
          <section className="text-center">
            <Card className="bg-gradient-to-r from-slate-800 to-slate-900 text-white border-0 shadow-xl">
              <CardContent className="pt-8 pb-8">
                <h3 className="text-2xl font-bold mb-4">Equipe de Desenvolvimento</h3>
                <p className="text-slate-300 mb-6 text-lg">Ana Oliveira, Melissa Rêgo e Murilo Lucena</p>
                <div className="flex justify-center gap-4">
                  <Button variant="secondary" className="bg-white text-slate-800 hover:bg-slate-100">
                    Ver Protótipo Completo
                  </Button>
                  <Button
                    variant="outline"
                    className="border-white text-white hover:bg-white hover:text-slate-800 bg-transparent"
                  >
                    Documentação
                  </Button>
                </div>
              </CardContent>
            </Card>
          </section>
        </div>
      </main>
    </div>
  )
}
