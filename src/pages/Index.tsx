import instagramArt from "@/assets/instagram-card.jpg";
import telegramArt from "@/assets/telegram-card.jpg";

const Index = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-zinc-950 via-zinc-900 to-zinc-950 flex items-center justify-center p-4">
      {/* Main Card Container with Glassmorphism */}
      <div className="w-full max-w-lg">
        <div className="relative backdrop-blur-xl bg-white/5 rounded-3xl border border-white/10 shadow-2xl shadow-black/50 p-8">
          {/* Glow effect */}
          <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-primary/10 via-transparent to-accent/10 pointer-events-none" />
          
          <div className="relative z-10">
            {/* Header */}
            <div className="text-center mb-8">
              <h1 className="text-5xl font-bold tracking-wider text-white mb-2">
                LINKS
              </h1>
              <div className="h-1 w-20 bg-gradient-to-r from-transparent via-white/50 to-transparent mx-auto" />
            </div>

            {/* Link Cards */}
            <div className="space-y-4 mb-8">
              {/* Instagram Card */}
              <a
                href="https://www.instagram.com/gabixjxh7w/"
                target="_blank"
                rel="noopener noreferrer"
                className="group block"
              >
                <div className="relative rounded-2xl overflow-hidden transition-all duration-300 hover:scale-[1.02] hover:shadow-2xl hover:shadow-pink-500/40">
                  <div className="absolute inset-0 bg-gradient-to-r from-pink-500/30 to-red-500/30 opacity-0 group-hover:opacity-100 transition-opacity blur-2xl" />
                  <div className="relative">
                    <div className="relative h-40 overflow-hidden rounded-t-2xl">
                      <img 
                        src={instagramArt} 
                        alt="Instagram" 
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-zinc-900 via-zinc-900/50 to-transparent" />
                    </div>
                    <div className="relative bg-zinc-900/95 backdrop-blur-md rounded-b-2xl p-5 border-t border-pink-500/20">
                      <p className="text-white font-bold text-sm tracking-wide uppercase">
                        MEU CANAL NO INSTAGRAM
                      </p>
                      <p className="text-gray-400 text-xs mt-1">
                        Conteúdo exclusivo e atualizações
                      </p>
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
                <div className="relative rounded-2xl overflow-hidden transition-all duration-300 hover:scale-[1.02] hover:shadow-2xl hover:shadow-blue-500/40">
                  <div className="absolute inset-0 bg-gradient-to-r from-blue-500/30 to-cyan-500/30 opacity-0 group-hover:opacity-100 transition-opacity blur-2xl" />
                  <div className="relative">
                    <div className="relative h-40 overflow-hidden rounded-t-2xl">
                      <img 
                        src={telegramArt} 
                        alt="Telegram" 
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-zinc-900 via-zinc-900/50 to-transparent" />
                    </div>
                    <div className="relative bg-zinc-900/95 backdrop-blur-md rounded-b-2xl p-5 border-t border-blue-500/20">
                      <p className="text-white font-bold text-sm tracking-wide uppercase">
                        MEU TELEGRAM
                      </p>
                      <p className="text-gray-400 text-xs mt-1">
                        Acesso direto e mensagens instantâneas
                      </p>
                    </div>
                  </div>
                </div>
              </a>
            </div>

            {/* Footer */}
            <div className="text-center pt-6 border-t border-white/5">
              <p className="text-gray-500 text-xs">
                © <span className="text-white font-medium">maah</span> — Todos os direitos reservados
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Index;

