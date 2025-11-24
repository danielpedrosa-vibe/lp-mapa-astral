"use client";

import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";

// Stars Background Component
function StarsBackground() {
  const [stars, setStars] = useState<Array<{left: number, top: number, delay: number}>>([]);

  useEffect(() => {
    setStars(
      [...Array(25)].map(() => ({
        left: Math.random() * 100,
        top: Math.random() * 100,
        delay: Math.random() * 3,
      }))
    );
  }, []);

  return (
    <div className="stars-container">
      {stars.map((star, i) => (
        <div
          key={i}
          className="star"
          style={{
            left: `${star.left}%`,
            top: `${star.top}%`,
            animationDelay: `${star.delay}s`,
          }}
        />
      ))}
    </div>
  );
}

export default function ObrigadoPage() {
  const searchParams = useSearchParams();
  const tipo = searchParams.get("tipo") || "mapa-astral";

  const tiposTitulo: Record<string, string> = {
    "mapa-astral": "Mapa Astral",
    "revolucao-solar": "Revolução Solar",
    "sinastria": "Mapa de Sinastria",
  };

  const tiposEmoji: Record<string, string> = {
    "mapa-astral": "🌙",
    "revolucao-solar": "☀️",
    "sinastria": "💕",
  };

  return (
    <main className="min-h-screen bg-gradient-to-b from-deep-purple via-night-blue to-black relative overflow-hidden">
      <StarsBackground />

      <div className="relative z-10 container mx-auto px-4 py-12 md:py-20">
        <div className="max-w-2xl mx-auto text-center">
          {/* Ícone de Sucesso */}
          <div className="mb-8 animate-bounce">
            <div className="inline-block p-6 bg-vibrant-gold rounded-full">
              <svg
                className="w-16 h-16 text-night-blue"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={3}
                  d="M5 13l4 4L19 7"
                />
              </svg>
            </div>
          </div>

          {/* Título */}
          <h1 className="font-playfair text-4xl md:text-5xl font-bold text-white mb-4">
            Dados Enviados com Sucesso!
          </h1>

          {/* Emoji do Tipo */}
          <div className="text-6xl mb-6 animate-float">
            {tiposEmoji[tipo]}
          </div>

          {/* Mensagem */}
          <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 mb-8 border-2 border-vibrant-gold/30">
            <p className="text-xl text-white mb-4">
              Obrigado por solicitar seu <strong>{tiposTitulo[tipo]}</strong>!
            </p>
            <p className="text-white/80 mb-4">
              Recebemos seus dados com sucesso. Em breve você receberá um e-mail de confirmação.
            </p>
            <div className="bg-vibrant-gold/20 border-l-4 border-vibrant-gold p-4 rounded-r-xl">
              <p className="text-white text-sm">
                <strong>✨ Próximos passos:</strong>
              </p>
              <ul className="text-white/90 text-sm mt-2 space-y-1 text-left">
                <li>• Você receberá seu {tiposTitulo[tipo]} em até 48 horas úteis</li>
                <li>• O material será enviado para o e-mail cadastrado no pagamento</li>
                <li>• Verifique sua caixa de spam caso não encontre o e-mail</li>
              </ul>
            </div>
          </div>

          {/* Botões de Ação */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/"
              className="px-8 py-3 bg-gradient-to-r from-vibrant-gold via-yellow-400 to-vibrant-gold text-black font-bold rounded-xl hover:scale-105 transition-transform"
            >
              Voltar para o Início
            </Link>
            <a
              href={`https://wa.me/${process.env.NEXT_PUBLIC_WHATSAPP_NUMBER}?text=Olá! Acabei de solicitar meu ${tiposTitulo[tipo]}.`}
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-3 bg-green-600 text-white font-bold rounded-xl hover:scale-105 transition-transform flex items-center justify-center gap-2"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
              </svg>
              Falar no WhatsApp
            </a>
          </div>

          {/* Informação Adicional */}
          <div className="mt-12 text-white/60 text-sm">
            <p>
              Caso tenha alguma dúvida, entre em contato conosco pelo WhatsApp.
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}
