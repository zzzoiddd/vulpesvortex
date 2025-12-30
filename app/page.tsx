import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Sparkles, Code, Gamepad2, Wrench } from 'lucide-react';
import Link from 'next/link';

export default function Home() {
  return (
    <main className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-hero py-20 px-4">
        <div className="container mx-auto text-center space-y-6">
          <h1 className="font-display font-bold text-5xl md:text-6xl lg:text-7xl text-text-primary">
            Ferramentas de IA
            <br />
            <span className="bg-gradient-accent bg-clip-text text-transparent">
              Prompt Engineering
            </span>
          </h1>
          <p className="text-xl text-text-secondary max-w-2xl mx-auto">
            Transforme suas ideias em prompts poderosos, aprenda jogando e domine a arte da comunicação com IA.
          </p>
          <div className="flex gap-4 justify-center flex-wrap">
            <Button variant="default" size="lg">
              Começar Grátis
            </Button>
            <Button variant="outline" size="lg">
              Ver Ferramentas
            </Button>
          </div>
        </div>
      </section>

      {/* Categories Grid */}
      <section className="py-20 px-4">
        <div className="container mx-auto">
          <h2 className="font-display font-bold text-3xl text-text-primary text-center mb-12">
            Explore por Categoria
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Link href="/tools?category=converters">
              <Card className="cursor-pointer h-full">
                <CardHeader>
                  <Wrench className="w-10 h-10 text-fox-orange mb-2" />
                  <CardTitle>Conversores</CardTitle>
                  <CardDescription>
                    PDF, Base64, QR Code e mais
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-text-tertiary">3 ferramentas</p>
                </CardContent>
              </Card>
            </Link>

            <Link href="/tools?category=ai">
              <Card className="cursor-pointer h-full">
                <CardHeader>
                  <Sparkles className="w-10 h-10 text-vortex-cyan mb-2" />
                  <CardTitle>IA Tools</CardTitle>
                  <CardDescription>
                    Prompt enhancer, debugger, A/B testing
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-text-tertiary">8 ferramentas</p>
                </CardContent>
              </Card>
            </Link>

            <Link href="/games">
              <Card className="cursor-pointer h-full">
                <CardHeader>
                  <Gamepad2 className="w-10 h-10 text-vortex-purple mb-2" />
                  <CardTitle>Jogos</CardTitle>
                  <CardDescription>
                    Aprenda prompt engineering jogando
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-text-tertiary">2 jogos</p>
                </CardContent>
              </Card>
            </Link>

            <Link href="/tools?category=utilities">
              <Card className="cursor-pointer h-full">
                <CardHeader>
                  <Code className="w-10 h-10 text-accent-success mb-2" />
                  <CardTitle>Utilitários</CardTitle>
                  <CardDescription>
                    ASCII art, compressor, markdown
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-text-tertiary">3 ferramentas</p>
                </CardContent>
              </Card>
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}