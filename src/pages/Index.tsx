import { Instagram, Send } from "lucide-react";

const Index = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-[hsl(var(--warm-gradient-start))] via-background to-[hsl(var(--warm-gradient-end))] relative overflow-hidden">
      {/* Silhouette background decorations */}
      <div className="absolute inset-0 opacity-10 pointer-events-none">
        <svg className="absolute top-20 right-10 w-64 h-96" viewBox="0 0 200 300" fill="currentColor">
          <path d="M100,50 Q120,80 110,120 T100,180 Q90,220 100,250 L90,250 Q80,220 90,180 T90,120 Q80,80 100,50 Z" className="text-foreground" />
        </svg>
        <svg className="absolute bottom-10 left-10 w-48 h-72" viewBox="0 0 200 300" fill="currentColor">
          <path d="M100,30 Q130,60 120,110 T110,170 Q100,210 110,240 L85,240 Q75,210 85,170 T95,110 Q85,60 100,30 Z" className="text-foreground" />
        </svg>
      </div>

      <div className="container mx-auto px-4 py-12 relative z-10">
        <div className="max-w-md mx-auto">
          {/* Header */}
          <div className="text-center mb-12 animate-fade-in">
            <h1 className="text-5xl font-bold mb-2 bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
              LINKS
            </h1>
            <p className="text-muted-foreground text-sm">Escolha sua plataforma</p>
          </div>

          {/* Link Cards */}
          <div className="space-y-6">
            {/* Instagram Card */}
            <a
              href="https://www.instagram.com/gabixjxh7w/"
              target="_blank"
              rel="noopener noreferrer"
              className="group block"
            >
              <div className="relative bg-gradient-to-br from-pink-600/20 to-red-600/20 backdrop-blur-sm rounded-2xl p-1 transition-all duration-300 hover:scale-[1.02] animate-neon-pulse">
                <div className="absolute inset-0 bg-gradient-to-r from-neon-pink to-neon-red rounded-2xl opacity-75 blur-sm animate-neon-pulse" />
                <div className="relative bg-card/90 backdrop-blur-md rounded-2xl p-6 border-2 border-neon-pink/50">
                  <div className="flex items-center gap-4">
                    <div className="bg-gradient-to-br from-pink-500 to-red-500 p-4 rounded-xl shadow-lg shadow-pink-500/50">
                      <Instagram className="w-8 h-8 text-white" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-xl font-bold text-foreground mb-1">MEU CANAL NO</h3>
                      <p className="text-neon-pink font-semibold text-lg">INSTAGRAM</p>
                      <p className="text-xs text-muted-foreground mt-1">Conteúdo exclusivo e atualizações</p>
                    </div>
                  </div>
                </div>
              </div>
            </a>

            {/* Telegram Card */}
            <a
              href="http://t.me/ClubOficial404_bot"
              target="_blank"
              rel="noopener noreferrer"
              className="group block"
            >
              <div className="relative bg-gradient-to-br from-blue-600/20 to-cyan-600/20 backdrop-blur-sm rounded-2xl p-1 transition-all duration-300 hover:scale-[1.02] animate-neon-pulse" style={{ animationDelay: "1s" }}>
                <div className="absolute inset-0 bg-gradient-to-r from-neon-blue to-cyan-400 rounded-2xl opacity-75 blur-sm animate-neon-pulse" style={{ animationDelay: "1s" }} />
                <div className="relative bg-card/90 backdrop-blur-md rounded-2xl p-6 border-2 border-neon-blue/50">
                  <div className="flex items-center gap-4">
                    <div className="bg-gradient-to-br from-blue-500 to-cyan-500 p-4 rounded-xl shadow-lg shadow-blue-500/50">
                      <Send className="w-8 h-8 text-white" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-xl font-bold text-foreground mb-1">MEU</h3>
                      <p className="text-neon-blue font-semibold text-lg">TELEGRAM</p>
                      <p className="text-xs text-muted-foreground mt-1">Acesso direto e mensagens instantâneas</p>
                    </div>
                  </div>
                </div>
              </div>
            </a>
          </div>

          {/* Footer */}
          <div className="mt-16 text-center">
            <p className="text-sm text-muted-foreground">
              Direitos reservados — <span className="text-primary font-semibold">maah</span>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Index;
