import { Instagram, Send } from "lucide-react";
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
                <div className="relative rounded-2xl overflow-hidden transition-all duration-300 hover:scale-[1.02] hover:shadow-2xl hover:shadow-pink-500/50 border border-pink-500/20">
                  {/* Background Image */}
                  <div className="relative h-32">
                    <img 
                      src={instagramArt} 
                      alt="Instagram" 
                      className="w-full h-full object-cover"
                    />
                    {/* Dark overlay gradient */}
                    <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/40 to-transparent" />
                    
                    {/* Hover glow effect */}
                    <div className="absolute inset-0 bg-gradient-to-r from-pink-500/20 to-red-500/20 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </div>
                  
                  {/* Content overlay */}
                  <div className="absolute inset-0 flex items-center p-6">
                    {/* Icon */}
                    <div className="shrink-0 mr-4">
                      <div className="bg-gradient-to-br from-pink-500 to-red-600 p-3 rounded-xl shadow-lg shadow-pink-500/50 group-hover:scale-110 transition-transform">
                        <Instagram className="w-8 h-8 text-white" />
                      </div>
                    </div>
                    
                    {/* Text */}
                    <div className="flex-1">
                      <p className="text-white font-bold text-sm tracking-wide uppercase drop-shadow-lg flex items-center gap-2">
                        MEU CANAL NO INSTAGRAM
                        <span className="text-2xl" style={{ 
                          filter: 'drop-shadow(2px 2px 4px rgba(0,0,0,0.8)) drop-shadow(-1px -1px 2px rgba(255,255,255,0.3))',
                          textShadow: '3px 3px 6px rgba(0,0,0,0.9), -1px -1px 2px rgba(255,255,255,0.3)'
                        }}>🔥💬</span>
                      </p>
                      <p className="text-gray-200 text-xs mt-1 drop-shadow-md">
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
                <div className="relative rounded-2xl overflow-hidden transition-all duration-300 hover:scale-[1.02] hover:shadow-2xl hover:shadow-blue-500/50 border border-blue-500/20">
                  {/* Background Image */}
                  <div className="relative h-32">
                    <img 
                      src={telegramArt} 
                      alt="Telegram" 
                      className="w-full h-full object-cover"
                    />
                    {/* Dark overlay gradient */}
                    <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/40 to-transparent" />
                    
                    {/* Hover glow effect */}
                    <div className="absolute inset-0 bg-gradient-to-r from-blue-500/20 to-cyan-500/20 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </div>
                  
                  {/* Content overlay */}
                  <div className="absolute inset-0 flex items-center p-6">
                    {/* Icon */}
                    <div className="shrink-0 mr-4">
                      <div className="bg-gradient-to-br from-blue-500 to-cyan-600 p-3 rounded-xl shadow-lg shadow-blue-500/50 group-hover:scale-110 transition-transform">
                        <Send className="w-8 h-8 text-white" />
                      </div>
                    </div>
                    
                    {/* Text */}
                    <div className="flex-1">
                      <p className="text-white font-bold text-sm tracking-wide uppercase drop-shadow-lg flex items-center gap-2">
                        MEU TELEGRAM
                        <span className="text-2xl" style={{ 
                          filter: 'drop-shadow(2px 2px 4px rgba(0,0,0,0.8)) drop-shadow(-1px -1px 2px rgba(255,255,255,0.3))',
                          textShadow: '3px 3px 6px rgba(0,0,0,0.9), -1px -1px 2px rgba(255,255,255,0.3)'
                        }}>😈🔥</span>
                      </p>
                      <p className="text-gray-200 text-xs mt-1 drop-shadow-md">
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

