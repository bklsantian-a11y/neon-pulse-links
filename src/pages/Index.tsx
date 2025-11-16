import instagramArt from "@/assets/instagram-banner.jpg";
import telegramArt from "@/assets/telegram-banner.jpg";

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
                <div className="relative bg-gradient-to-r from-pink-500/5 to-red-500/5 backdrop-blur-sm rounded-2xl p-4 transition-all duration-300 hover:scale-[1.01] hover:shadow-xl hover:shadow-pink-500/20 border border-pink-500/10">
                  <div className="absolute inset-0 bg-gradient-to-r from-pink-500/10 to-red-500/10 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity" />
                  
                  <div className="relative flex flex-col sm:flex-row items-center gap-4">
                    {/* Image Banner */}
                    <div className="w-full sm:w-48 h-24 rounded-xl overflow-hidden shrink-0">
                      <img 
                        src={instagramArt} 
                        alt="Instagram" 
                        className="w-full h-full object-cover"
                      />
                    </div>
                    
                    {/* Text Content */}
                    <div className="flex-1 text-center sm:text-left">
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
                <div className="relative bg-gradient-to-r from-blue-500/5 to-cyan-500/5 backdrop-blur-sm rounded-2xl p-4 transition-all duration-300 hover:scale-[1.01] hover:shadow-xl hover:shadow-blue-500/20 border border-blue-500/10">
                  <div className="absolute inset-0 bg-gradient-to-r from-blue-500/10 to-cyan-500/10 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity" />
                  
                  <div className="relative flex flex-col sm:flex-row items-center gap-4">
                    {/* Image Banner */}
                    <div className="w-full sm:w-48 h-24 rounded-xl overflow-hidden shrink-0">
                      <img 
                        src={telegramArt} 
                        alt="Telegram" 
                        className="w-full h-full object-cover"
                      />
                    </div>
                    
                    {/* Text Content */}
                    <div className="flex-1 text-center sm:text-left">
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

