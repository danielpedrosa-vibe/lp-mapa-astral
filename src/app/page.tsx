"use client";

import { useState, useEffect } from "react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

// Countdown Timer Component
function CountdownTimer() {
  const [timeLeft, setTimeLeft] = useState({
    hours: 23,
    minutes: 47,
    seconds: 15,
  });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev.seconds > 0) {
          return { ...prev, seconds: prev.seconds - 1 };
        } else if (prev.minutes > 0) {
          return { ...prev, minutes: prev.minutes - 1, seconds: 59 };
        } else if (prev.hours > 0) {
          return { hours: prev.hours - 1, minutes: 59, seconds: 59 };
        }
        return { hours: 23, minutes: 59, seconds: 59 };
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="bg-gradient-to-br from-black via-gray-900 to-black text-white py-4 px-6 rounded-xl inline-block border-2 border-vibrant-gold shadow-lg">
      <p className="text-xs mb-2 text-center text-vibrant-gold font-bold">&#9200; OFERTA EXPIRA EM:</p>
      <div className="flex gap-2 justify-center text-3xl font-bold">
        <span className="bg-urgency-red/20 px-2 py-1 rounded">{String(timeLeft.hours).padStart(2, "0")}</span>
        <span className="text-vibrant-gold">:</span>
        <span className="bg-urgency-red/20 px-2 py-1 rounded">{String(timeLeft.minutes).padStart(2, "0")}</span>
        <span className="text-vibrant-gold">:</span>
        <span className="bg-urgency-red/20 px-2 py-1 rounded">{String(timeLeft.seconds).padStart(2, "0")}</span>
      </div>
      <div className="flex gap-4 justify-center text-xs mt-2 text-white/70">
        <span>horas</span>
        <span>min</span>
        <span>seg</span>
      </div>
    </div>
  );
}

// Stars Background Component - Optimized for performance
function StarsBackground() {
  const [stars, setStars] = useState<Array<{left: number, top: number, delay: number}>>([]);

  useEffect(() => {
    // Generate stars only on client to avoid hydration mismatch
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

// Fixed Mobile CTA Component
function FixedMobileCTA() {
  const [isVisible, setIsVisible] = useState(false);
  const checkoutUrl = process.env.NEXT_PUBLIC_CHECKOUT_URL || "#checkout";

  useEffect(() => {
    const handleScroll = () => {
      // Show after scrolling 500px
      setIsVisible(window.scrollY > 500);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div
      className={`fixed bottom-0 left-0 right-0 z-40 md:hidden transition-all duration-300 ${
        isVisible ? 'translate-y-0' : 'translate-y-full'
      }`}
    >
      <div className="bg-gradient-to-r from-night-blue to-deep-purple p-3 border-t-2 border-vibrant-gold shadow-2xl">
        <a
          href={checkoutUrl}
          target={checkoutUrl.startsWith("http") ? "_blank" : undefined}
          rel={checkoutUrl.startsWith("http") ? "noopener noreferrer" : undefined}
          className="block text-center w-full bg-gradient-to-r from-vibrant-gold via-yellow-400 to-vibrant-gold text-black font-bold py-3 px-4 rounded-lg transition-all duration-300 active:scale-95"
        >
          <span className="text-sm">&#128293; GARANTIR MEU MAPA - R$ 97</span>
        </a>
      </div>
    </div>
  );
}

// WhatsApp Floating Button
function WhatsAppButton() {
  const whatsappNumber = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "5571999999999";

  return (
    <a
      href={`https://wa.me/${whatsappNumber}?text=Olá! Tenho dúvidas sobre o Mapa Astral da Alma`}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-20 right-4 md:bottom-6 md:right-6 z-40 bg-[#25D366] hover:bg-[#128C7E] text-white w-12 h-12 md:w-14 md:h-14 rounded-full flex items-center justify-center shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-110"
      aria-label="Contato via WhatsApp"
    >
      <svg className="w-6 h-6 md:w-7 md:h-7" fill="currentColor" viewBox="0 0 24 24">
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
      </svg>
    </a>
  );
}

// CTA Button Component
function CTAButton({ className = "" }: { className?: string }) {
  const checkoutUrl = process.env.NEXT_PUBLIC_CHECKOUT_URL || "#checkout";

  return (
    <a
      href={checkoutUrl}
      target={checkoutUrl.startsWith("http") ? "_blank" : undefined}
      rel={checkoutUrl.startsWith("http") ? "noopener noreferrer" : undefined}
      className={`relative block text-center w-full max-w-md mx-auto bg-gradient-to-r from-vibrant-gold via-yellow-400 to-vibrant-gold text-black font-bold py-4 px-8 rounded-xl transition-all duration-300 hover:scale-105 hover:shadow-2xl active:scale-95 animate-pulse-glow overflow-hidden ${className}`}
    >
      <span className="relative z-10">
        <span className="text-lg">&#128293; QUERO MEU MAPA AGORA</span>
        <br />
        <span className="text-sm font-semibold">R$ 97 à vista ou 12x de R$ 10,03</span>
      </span>
    </a>
  );
}

// Notification Manager Component - coordinates both notifications
function NotificationManager() {
  const [activeNotification, setActiveNotification] = useState<'none' | 'social' | 'scarcity'>('none');
  const [socialIndex, setSocialIndex] = useState(0);
  const [unitsLeft, setUnitsLeft] = useState(7);

  const socialNotifications = [
    { name: "Maria S.", city: "São Paulo, SP", time: "2 min" },
    { name: "Ana C.", city: "Rio de Janeiro, RJ", time: "5 min" },
    { name: "Juliana M.", city: "Belo Horizonte, MG", time: "8 min" },
    { name: "Fernanda R.", city: "Curitiba, PR", time: "12 min" },
    { name: "Patrícia L.", city: "Porto Alegre, RS", time: "15 min" },
    { name: "Camila F.", city: "Salvador, BA", time: "18 min" },
    { name: "Beatriz A.", city: "Brasília, DF", time: "22 min" },
    { name: "Larissa P.", city: "Fortaleza, CE", time: "25 min" },
    { name: "Carolina V.", city: "Recife, PE", time: "28 min" },
    { name: "Amanda G.", city: "Florianópolis, SC", time: "32 min" },
  ];

  useEffect(() => {
    // Start with social proof after 5 seconds
    const initialDelay = setTimeout(() => {
      showSocialNotification();
    }, 5000);

    return () => clearTimeout(initialDelay);
  }, []);

  const showSocialNotification = () => {
    setActiveNotification('social');

    // Hide after 4 seconds, then show scarcity
    setTimeout(() => {
      setActiveNotification('none');

      // Show scarcity after 3 seconds
      setTimeout(() => {
        showScarcityNotification();
      }, 3000);
    }, 4000);
  };

  const showScarcityNotification = () => {
    setActiveNotification('scarcity');

    // Hide after 5 seconds, then schedule next social
    setTimeout(() => {
      setActiveNotification('none');
      setUnitsLeft(prev => Math.max(1, prev - 1));

      // Show next social after 8-12 seconds
      const nextDelay = Math.random() * 4000 + 8000;
      setTimeout(() => {
        setSocialIndex(prev => (prev + 1) % socialNotifications.length);
        showSocialNotification();
      }, nextDelay);
    }, 5000);
  };

  const currentSocial = socialNotifications[socialIndex];

  return (
    <>
      {/* Social Proof Notification */}
      <div
        className={`fixed bottom-2 left-2 md:bottom-4 md:left-4 z-50 transition-all duration-500 transform ${
          activeNotification === 'social' ? "translate-x-0 opacity-100" : "-translate-x-full opacity-0"
        }`}
      >
        <div className="bg-gradient-to-r from-white to-gray-50 rounded-lg md:rounded-xl shadow-2xl border border-vibrant-gold/50 md:border-2 p-2 md:p-3 max-w-[220px] md:max-w-xs">
          <div className="flex items-center gap-2 md:gap-3">
            {/* Avatar */}
            <div className="w-8 h-8 md:w-10 md:h-10 bg-gradient-to-br from-mystic-purple to-deep-purple rounded-full flex items-center justify-center text-white font-bold text-xs md:text-sm flex-shrink-0">
              {currentSocial.name.charAt(0)}
            </div>

            {/* Content */}
            <div className="flex-1 min-w-0">
              <p className="text-[10px] md:text-xs text-night-blue font-semibold truncate">
                {currentSocial.name} <span className="text-gray-500 font-normal">de</span> {currentSocial.city}
              </p>
              <p className="text-[10px] md:text-xs text-gray-600">
                comprou <span className="text-mystic-purple font-semibold">Mapa Astral</span>
              </p>
              <p className="text-[9px] md:text-xs text-gray-400">
                há {currentSocial.time}
              </p>
            </div>

            {/* Verified badge */}
            <div className="flex-shrink-0">
              <span className="text-guarantee-green text-sm md:text-lg">&#9989;</span>
            </div>
          </div>

          {/* Bottom indicator */}
          <div className="mt-1.5 md:mt-2 pt-1.5 md:pt-2 border-t border-gray-100 flex items-center justify-between">
            <span className="text-[9px] md:text-xs text-gray-400">Verificada</span>
            <span className="text-[9px] md:text-xs text-vibrant-gold font-semibold">&#128293; Black Friday</span>
          </div>
        </div>
      </div>

      {/* Scarcity Notification */}
      <div
        className={`fixed bottom-2 right-2 md:bottom-4 md:right-4 z-50 transition-all duration-500 transform ${
          activeNotification === 'scarcity' ? "translate-x-0 opacity-100" : "translate-x-full opacity-0"
        }`}
      >
        <div className="bg-gradient-to-r from-urgency-red to-red-700 rounded-lg md:rounded-xl shadow-2xl p-2 md:p-3 max-w-[200px] md:max-w-xs border border-white/20 md:border-2">
          <div className="flex items-center gap-2 md:gap-3">
            {/* Warning icon */}
            <div className="w-7 h-7 md:w-10 md:h-10 bg-white/20 rounded-full flex items-center justify-center flex-shrink-0 animate-pulse">
              <span className="text-sm md:text-xl">&#9888;&#65039;</span>
            </div>

            {/* Content */}
            <div className="flex-1">
              <p className="text-[10px] md:text-xs text-white/80 font-medium">
                ATENÇÃO!
              </p>
              <p className="text-xs md:text-sm text-white font-bold">
                Restam <span className="text-vibrant-gold text-sm md:text-lg">{unitsLeft}</span> unidades
              </p>
              <p className="text-[10px] md:text-xs text-white/90">
                preço Black Friday
              </p>
            </div>
          </div>

          {/* Progress bar showing scarcity */}
          <div className="mt-1.5 md:mt-2 pt-1.5 md:pt-2 border-t border-white/20">
            <div className="w-full bg-white/20 rounded-full h-1.5 md:h-2 overflow-hidden">
              <div
                className="bg-vibrant-gold h-1.5 md:h-2 rounded-full transition-all duration-500"
                style={{ width: `${(unitsLeft / 15) * 100}%` }}
              ></div>
            </div>
            <p className="text-[9px] md:text-xs text-white/70 mt-0.5 md:mt-1 text-center">
              {unitsLeft} de 15 restantes
            </p>
          </div>
        </div>
      </div>
    </>
  );
}

export default function Home() {
  const [modalOpen, setModalOpen] = useState<'none' | 'termos' | 'privacidade'>('none');

  return (
    <main className="overflow-x-hidden">
      {/* Modals */}
      {modalOpen === 'termos' && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70" onClick={() => setModalOpen('none')}>
          <div className="bg-white rounded-2xl max-w-3xl max-h-[90vh] overflow-y-auto p-8 relative shadow-2xl [&::-webkit-scrollbar]:w-2 [&::-webkit-scrollbar-track]:bg-gray-100 [&::-webkit-scrollbar-track]:rounded-full [&::-webkit-scrollbar-thumb]:bg-elegant-gold [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-thumb]:hover:bg-vibrant-gold" onClick={(e) => e.stopPropagation()}>
            <button onClick={() => setModalOpen('none')} className="absolute top-6 right-6 text-gray-400 hover:text-gray-600 text-3xl font-light transition-colors duration-200 w-8 h-8 flex items-center justify-center hover:bg-gray-100 rounded-full">&times;</button>
            <h2 className="text-3xl font-playfair font-bold text-night-blue mb-6 pr-8">Termos de Uso</h2>
            <div className="text-sm text-gray-700 space-y-4">
              <p><strong>Última atualização: Janeiro de 2025</strong></p>

              <h3 className="font-bold text-base mt-4">1. Aceitação dos Termos</h3>
              <p>Ao acessar e usar este site, você aceita e concorda em ficar vinculado aos termos e condições deste acordo. Se você não concordar com qualquer parte destes termos, não deverá usar nosso site.</p>

              <h3 className="font-bold text-base mt-4">2. Descrição do Serviço</h3>
              <p>O Mapa Astral da Alma oferece análises astrológicas personalizadas em formato digital (PDF). O produto é entregue via e-mail em até 48 horas úteis após a confirmação do pagamento e envio dos dados de nascimento.</p>

              <h3 className="font-bold text-base mt-4">3. Produto Digital</h3>
              <p>O Mapa Astral é um produto digital de entretenimento e autoconhecimento. Não substitui orientação médica, psicológica, jurídica ou financeira profissional.</p>

              <h3 className="font-bold text-base mt-4">4. Dados Necessários</h3>
              <p>Para gerar seu mapa, você deverá fornecer: data de nascimento, hora de nascimento (aproximada ou exata) e local de nascimento. Estes dados são utilizados exclusivamente para cálculos astrológicos.</p>

              <h3 className="font-bold text-base mt-4">5. Direitos Autorais</h3>
              <p>Todo o conteúdo do mapa gerado é protegido por direitos autorais. O mapa é para uso pessoal e não pode ser reproduzido, distribuído ou comercializado sem autorização expressa.</p>

              <h3 className="font-bold text-base mt-4">6. Garantia de Satisfação</h3>
              <p>Oferecemos garantia de 7 dias. Se você não ficar satisfeito com seu mapa, entre em contato para solicitar reembolso total.</p>

              <h3 className="font-bold text-base mt-4">7. Limitação de Responsabilidade</h3>
              <p>O Mapa Astral da Alma não se responsabiliza por decisões tomadas com base nas informações fornecidas no mapa astrológico. A astrologia é uma ferramenta de autoconhecimento, não uma ciência exata.</p>

              <h3 className="font-bold text-base mt-4">8. Modificações</h3>
              <p>Reservamo-nos o direito de modificar estes termos a qualquer momento. As alterações entrarão em vigor imediatamente após sua publicação no site.</p>

              <h3 className="font-bold text-base mt-4">9. Contato</h3>
              <p>Para dúvidas sobre estes termos, entre em contato: astrologia.psa@gmail.com</p>
            </div>
          </div>
        </div>
      )}

      {modalOpen === 'privacidade' && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70" onClick={() => setModalOpen('none')}>
          <div className="bg-white rounded-2xl max-w-3xl max-h-[90vh] overflow-y-auto p-8 relative shadow-2xl [&::-webkit-scrollbar]:w-2 [&::-webkit-scrollbar-track]:bg-gray-100 [&::-webkit-scrollbar-track]:rounded-full [&::-webkit-scrollbar-thumb]:bg-elegant-gold [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-thumb]:hover:bg-vibrant-gold" onClick={(e) => e.stopPropagation()}>
            <button onClick={() => setModalOpen('none')} className="absolute top-6 right-6 text-gray-400 hover:text-gray-600 text-3xl font-light transition-colors duration-200 w-8 h-8 flex items-center justify-center hover:bg-gray-100 rounded-full">&times;</button>
            <h2 className="text-3xl font-playfair font-bold text-night-blue mb-6 pr-8">Política de Privacidade</h2>
            <div className="text-sm text-gray-700 space-y-4">
              <p><strong>Última atualização: Janeiro de 2025</strong></p>

              <h3 className="font-bold text-base mt-4">1. Informações que Coletamos</h3>
              <p>Coletamos as seguintes informações:</p>
              <ul className="list-disc pl-5 space-y-1">
                <li>Dados de nascimento (data, hora, local) para geração do mapa</li>
                <li>Nome e e-mail para entrega do produto</li>
                <li>Informações de pagamento (processadas por nossos parceiros seguros)</li>
                <li>Dados de navegação (cookies, IP) para melhorar a experiência</li>
              </ul>

              <h3 className="font-bold text-base mt-4">2. Como Usamos suas Informações</h3>
              <p>Utilizamos seus dados para:</p>
              <ul className="list-disc pl-5 space-y-1">
                <li>Gerar e entregar seu mapa astral personalizado</li>
                <li>Processar pagamentos</li>
                <li>Enviar comunicações sobre seu pedido</li>
                <li>Melhorar nossos serviços</li>
                <li>Cumprir obrigações legais</li>
              </ul>

              <h3 className="font-bold text-base mt-4">3. Compartilhamento de Dados</h3>
              <p>NÃO vendemos, alugamos ou compartilhamos seus dados pessoais com terceiros, exceto:</p>
              <ul className="list-disc pl-5 space-y-1">
                <li>Processadores de pagamento (para completar transações)</li>
                <li>Provedores de e-mail (para entrega do produto)</li>
                <li>Quando exigido por lei</li>
              </ul>

              <h3 className="font-bold text-base mt-4">4. Segurança dos Dados</h3>
              <p>Implementamos medidas de segurança técnicas e organizacionais para proteger seus dados contra acesso não autorizado, alteração, divulgação ou destruição.</p>

              <h3 className="font-bold text-base mt-4">5. Seus Direitos (LGPD)</h3>
              <p>Você tem direito a:</p>
              <ul className="list-disc pl-5 space-y-1">
                <li>Confirmar a existência de tratamento de dados</li>
                <li>Acessar seus dados</li>
                <li>Corrigir dados incompletos ou desatualizados</li>
                <li>Solicitar anonimização ou exclusão</li>
                <li>Revogar consentimento</li>
              </ul>

              <h3 className="font-bold text-base mt-4">6. Cookies</h3>
              <p>Usamos cookies para melhorar a experiência de navegação. Você pode desativá-los nas configurações do navegador, mas isso pode afetar algumas funcionalidades.</p>

              <h3 className="font-bold text-base mt-4">7. Retenção de Dados</h3>
              <p>Mantemos seus dados pelo tempo necessário para cumprir as finalidades descritas nesta política ou conforme exigido por lei.</p>

              <h3 className="font-bold text-base mt-4">8. Menores de Idade</h3>
              <p>Nossos serviços são destinados a maiores de 18 anos. Não coletamos intencionalmente dados de menores.</p>

              <h3 className="font-bold text-base mt-4">9. Alterações nesta Política</h3>
              <p>Podemos atualizar esta política periodicamente. Alterações significativas serão comunicadas por e-mail.</p>

              <h3 className="font-bold text-base mt-4">10. Contato</h3>
              <p>Para exercer seus direitos ou esclarecer dúvidas sobre privacidade:</p>
              <p>E-mail: astrologia.psa@gmail.com</p>
            </div>
          </div>
        </div>
      )}

      {/* Notifications */}
      <NotificationManager />

      {/* Fixed Elements */}
      <FixedMobileCTA />
      <WhatsAppButton />

      {/* SECTION 1: HERO */}
      <section className="hero-gradient min-h-screen relative flex flex-col items-center justify-center section-padding text-white">
        <StarsBackground />

        {/* Black Friday Banner */}
        <div className="absolute top-0 left-0 right-0 bg-gradient-to-r from-urgency-red via-black to-urgency-red py-2 text-center">
          <p className="text-sm font-bold animate-pulse">
            &#128293; BLACK FRIDAY - 91% OFF &#128293;
          </p>
        </div>

        <div className="container-max text-center z-10 mt-8">
          {/* Black Friday Badge */}
          <div className="inline-block bg-gradient-to-r from-urgency-red to-vibrant-gold text-white px-4 py-1 rounded-full text-sm font-bold mb-4 animate-pulse">
            BLACK FRIDAY 2025
          </div>

          {/* Moon Icon */}
          <div className="text-5xl mb-4 animate-float">
            <span role="img" aria-label="lua">
              &#127769;
            </span>
          </div>

          {/* Headline */}
          <h1 className="font-playfair text-3xl md:text-4xl lg:text-5xl font-bold mb-4 leading-tight">
            Descubra A Linguagem Secreta
            <br />
            da Sua Alma Escrita nas Estrelas
          </h1>

          {/* Sub-headline */}
          <p className="text-lg md:text-xl text-white/90 mb-8 max-w-2xl mx-auto">
            O único Mapa Astral profissional com precisão de graus exatos,
            disponível em 3 idiomas
          </p>

          {/* Badges */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-8 max-w-xl mx-auto">
            <div className="trust-badge">
              <span role="img" aria-label="globo">
                &#127758;
              </span>{" "}
              3 IDIOMAS
            </div>
            <div className="trust-badge">
              <span role="img" aria-label="raio">
                &#9889;
              </span>{" "}
              GRAUS EXATOS
            </div>
            <div className="trust-badge">
              <span role="img" aria-label="livro">
                &#128214;
              </span>{" "}
              70+ PÁGINAS
            </div>
            <div className="trust-badge">
              <span role="img" aria-label="check">
                &#9989;
              </span>{" "}
              7 DIAS
            </div>
          </div>

          {/* CTA Button */}
          <CTAButton />

          {/* Trust Indicators */}
          <div className="flex flex-wrap justify-center gap-4 mt-6 text-sm text-white/80">
            <span>
              <span role="img" aria-label="cadeado">
                &#128274;
              </span>{" "}
              Pagamento Seguro
            </span>
            <span>
              <span role="img" aria-label="estrela">
                &#11088;
              </span>{" "}
              10.374+ clientes
            </span>
            <span>
              <span role="img" aria-label="email">
                &#128231;
              </span>{" "}
              Entrega 48h
            </span>
            <span>
              <span role="img" aria-label="check">
                &#9989;
              </span>{" "}
              Garantia 7 dias
            </span>
          </div>

          {/* Payment Methods */}
          <div className="flex flex-wrap justify-center items-center gap-3 mt-4">
            <div className="bg-white/10 backdrop-blur-sm px-3 py-1.5 rounded-lg flex items-center gap-2">
              <span className="text-green-400 text-sm font-bold">PIX</span>
              <span className="text-white/60 text-xs">à vista</span>
            </div>
            <div className="bg-white/10 backdrop-blur-sm px-3 py-1.5 rounded-lg flex items-center gap-2">
              <span className="text-blue-400 text-xs">💳</span>
              <span className="text-white/60 text-xs">12x cartão</span>
            </div>
            <div className="bg-white/10 backdrop-blur-sm px-3 py-1.5 rounded-lg flex items-center gap-2">
              <span className="text-white/60 text-xs">Visa • Master • Elo</span>
            </div>
          </div>

          {/* Scroll Indicator */}
          <div className="mt-12 animate-bounce-gentle">
            <span className="text-white/60 text-sm">
              <span role="img" aria-label="seta">
                &#128071;
              </span>{" "}
              Role para descobrir mais
            </span>
          </div>
        </div>
      </section>

      {/* SECTION 2: PAIN IDENTIFICATION */}
      <section className="bg-gradient-to-b from-deep-purple/10 to-white section-padding">
        <div className="container-max">
          <h2 className="font-playfair text-2xl md:text-3xl font-bold text-center text-night-blue mb-6 md:mb-10">
            VOCÊ JÁ SENTIU QUE...
          </h2>

          <div className="space-y-3 max-w-2xl mx-auto">
            {[
              "Existe algo maior te guiando, mas não sabe exatamente o quê?",
              'Algumas pessoas "nascem com sorte" e você quer entender seu próprio caminho?',
              "Relacionamentos repetem os mesmos padrões e você não sabe por quê?",
              "Há talentos dentro de você esperando para despertar?",
              "Decisões importantes te paralisam por medo de errar?",
              "Você nasceu para algo maior mas ainda não descobriu o quê?",
            ].map((pain, index) => (
              <div
                key={index}
                className="bg-gradient-to-r from-night-blue to-deep-purple text-white p-4 rounded-xl border-l-4 border-vibrant-gold shadow-lg transition-all duration-300 hover:scale-[1.02] hover:shadow-xl"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <span className="text-vibrant-gold" role="img" aria-label="pin">
                  &#128204;
                </span>{" "}
                {pain}
              </div>
            ))}
          </div>

          {/* Divider */}
          <div className="w-20 h-1 bg-elegant-gold mx-auto my-6 md:my-10" />

          {/* Statement */}
          <div className="text-center max-w-xl mx-auto bg-gradient-to-br from-night-blue to-deep-purple p-4 md:p-6 rounded-xl shadow-xl border border-elegant-gold/30">
            <p className="text-lg md:text-xl font-semibold text-white leading-relaxed">
              Você NÃO está perdida.
              <br />
              <br />
              Você apenas ainda NÃO leu o manual da sua alma.
              <br />
              <br />
              <span className="bg-gradient-to-r from-vibrant-gold to-elegant-gold bg-clip-text text-transparent font-bold">
                Está escrito nas estrelas.
              </span>
            </p>
          </div>
        </div>
      </section>

      {/* SECTION 3: DIFFERENTIATION */}
      <section className="bg-night-blue section-padding text-white">
        <div className="container-max">
          <h2 className="font-playfair text-2xl md:text-3xl font-bold text-center text-white mb-6 md:mb-10">
            Por Que o Mapa Astral da Alma
            <br />É Diferente de Tudo Que Você Já Viu?
          </h2>

          {/* Comparison Table - Premium Design */}
          <div className="bg-gradient-to-br from-gray-900 to-black rounded-2xl shadow-2xl p-4 md:p-6 mb-6 md:mb-10 max-w-lg mx-auto overflow-hidden border-2 border-elegant-gold">
            <h3 className="font-bold text-center mb-4 text-vibrant-gold text-lg">
              &#128081; COMPARAÇÃO RÁPIDA
            </h3>
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b-2 border-elegant-gold/50">
                  <th className="py-3 text-left text-white/70"></th>
                  <th className="py-3 text-center text-white/70">Outros</th>
                  <th className="py-3 text-center">
                    <span className="bg-gradient-to-r from-vibrant-gold to-elegant-gold bg-clip-text text-transparent font-bold">
                      MAPA DA ALMA
                    </span>
                  </th>
                </tr>
              </thead>
              <tbody>
                {[
                  ["Páginas", "10-30", "70+"],
                  ["Precisão", "Signo", "Graus"],
                  ["Aspectos", "cross", "check"],
                  ["12 Casas", "cross", "check"],
                  ["Visual HD", "cross", "check"],
                  ["Idiomas", "1", "3"],
                  ["Revisão", "Auto", "Astrólogo"],
                  ["Garantia", "cross", "7 dias"],
                ].map(([feature, others, ours], index) => (
                  <tr key={index} className="border-b border-white/10">
                    <td className="py-2 font-medium text-white/80">{feature}</td>
                    <td className="py-2 text-center text-white/50">
                      {others === "cross" ? (
                        <span className="text-urgency-red">&#10060;</span>
                      ) : (
                        others
                      )}
                    </td>
                    <td className="py-2 text-center font-bold">
                      {ours === "check" ? (
                        <span className="text-guarantee-green text-lg">&#10003;</span>
                      ) : (
                        <span className="text-vibrant-gold">{ours}</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Accordion Features */}
          <div className="max-w-2xl mx-auto">
            <Accordion type="single" collapsible className="space-y-3">
              <AccordionItem value="precision" className="bg-white border-2 border-elegant-gold rounded-xl overflow-hidden">
                <AccordionTrigger className="px-4 py-3 hover:no-underline text-night-blue">
                  <span className="flex items-center gap-2">
                    <span role="img" aria-label="raio">
                      &#9889;
                    </span>{" "}
                    PRECISÃO DE GRAUS EXATOS
                  </span>
                </AccordionTrigger>
                <AccordionContent className="px-4 pb-4 text-gray-600">
                  <p className="mb-3">
                    Enquanto outros dizem apenas &quot;Sol em Áries&quot;, você
                    descobre:
                  </p>
                  <p className="font-semibold text-mystic-purple mb-3">
                    &quot;Sol a 23°47&apos; de Áries na Casa 10&quot;
                  </p>
                  <p className="mb-3">
                    Essa precisão muda TUDO na interpretação.
                  </p>
                  <p>
                    É a diferença entre saber que nasceu &quot;no Brasil&quot; e
                    saber que nasceu em &quot;Santo Antônio de Jesus, Bahia, às
                    14h37 de 15 de março&quot;.
                  </p>
                  <p className="mt-3 font-semibold">
                    A precisão revela seu MAPA REAL.
                  </p>
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="languages" className="bg-white border-2 border-elegant-gold rounded-xl overflow-hidden">
                <AccordionTrigger className="px-4 py-3 hover:no-underline text-night-blue">
                  <span className="flex items-center gap-2">
                    <span role="img" aria-label="globo">
                      &#127758;
                    </span>{" "}
                    ÚNICO EM 3 IDIOMAS
                  </span>
                </AccordionTrigger>
                <AccordionContent className="px-4 pb-4 text-gray-600">
                  <p className="font-semibold text-mystic-purple mb-3">
                    EXCLUSIVIDADE TOTAL:
                  </p>
                  <p className="mb-3">Escolha receber seu mapa em:</p>
                  <ul className="space-y-1 mb-4">
                    <li>
                      <span role="img" aria-label="brasil">
                        &#127463;&#127479;
                      </span>{" "}
                      Português (Brasil)
                    </li>
                    <li>
                      <span role="img" aria-label="usa">
                        &#127482;&#127480;
                      </span>{" "}
                      English (International)
                    </li>
                    <li>
                      <span role="img" aria-label="espanha">
                        &#127466;&#127480;
                      </span>{" "}
                      Español (Internacional)
                    </li>
                  </ul>
                  <p className="mb-2">Perfeito para:</p>
                  <ul className="space-y-1">
                    <li>
                      <span role="img" aria-label="check">
                        &#10003;
                      </span>{" "}
                      Presentear família no exterior
                    </li>
                    <li>
                      <span role="img" aria-label="check">
                        &#10003;
                      </span>{" "}
                      Brasileiros vivendo fora
                    </li>
                    <li>
                      <span role="img" aria-label="check">
                        &#10003;
                      </span>{" "}
                      Profissionais internacionais
                    </li>
                    <li>
                      <span role="img" aria-label="check">
                        &#10003;
                      </span>{" "}
                      Compartilhar com parceiro estrangeiro
                    </li>
                  </ul>
                  <p className="mt-4 font-bold text-urgency-red">
                    NENHUM outro mapa astral oferece isso!
                  </p>
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="depth" className="bg-white border-2 border-elegant-gold rounded-xl overflow-hidden">
                <AccordionTrigger className="px-4 py-3 hover:no-underline text-night-blue">
                  <span className="flex items-center gap-2">
                    <span role="img" aria-label="livro">
                      &#128214;
                    </span>{" "}
                    70+ PÁGINAS DE PROFUNDIDADE REAL
                  </span>
                </AccordionTrigger>
                <AccordionContent className="px-4 pb-4 text-gray-600">
                  <p className="mb-3">
                    Não é um &quot;resuminho&quot; genérico.
                    <br />É um LIVRO sobre sua alma.
                  </p>
                  <p className="mb-2">Clientes relatam:</p>
                  <ul className="space-y-2 italic">
                    <li>
                      &quot;Leio há 3 anos e sempre descubro algo novo&quot;
                    </li>
                    <li>
                      &quot;É como um manual que evolui comigo&quot;
                    </li>
                    <li>
                      &quot;Cada fase da vida, uma página faz sentido&quot;
                    </li>
                  </ul>
                  <p className="mt-4 font-semibold">
                    Você não recebe informação descartável.
                    <br />
                    Você recebe um DOCUMENTO VITALÍCIO.
                  </p>
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </div>
        </div>
      </section>

      {/* SECTION 4: VALUE STACK */}
      <section className="bg-gradient-to-b from-mystic-purple/10 to-white section-padding relative overflow-hidden">
        <div className="container-max">
          <div className="text-center mb-6 md:mb-10">
            <span className="inline-block bg-gradient-to-r from-night-blue to-deep-purple text-white px-4 py-1 rounded-full text-sm font-bold mb-3">
              PACOTE COMPLETO
            </span>
            <h2 className="font-playfair text-2xl md:text-3xl font-bold text-night-blue">
              O Que Está Incluído no Seu
              <br />
              <span className="bg-gradient-to-r from-mystic-purple to-deep-purple bg-clip-text text-transparent">
                Mapa Astral da Alma
              </span>
            </h2>
          </div>

          {/* Stack Items */}
          <div className="space-y-4 max-w-2xl mx-auto">
            {[
              {
                icon: "\uD83D\uDCD6",
                title: "RELATÓRIO MAPA DA ALMA COMPLETO",
                items: [
                  "70+ páginas de análise profunda",
                  "Todos os 10 planetas interpretados",
                  "12 casas astrológicas detalhadas",
                  "Aspectos harmônicos e desafiadores",
                  "Nodos Lunares (missão evolutiva)",
                  "Metodologia Luz & Sombra",
                ],
                value: "R$ 397,00",
              },
              {
                icon: "\uD83C\uDFA8",
                title: "MANDALA PERSONALIZADA EM ALTA RESOLUÇÃO",
                items: [
                  "Mapa visual colorido profissional",
                  "Qualidade HD para impressão",
                  "Design limpo e interpretável",
                  "Pronto para emoldurar",
                  "Símbolo único da sua alma",
                ],
                value: "R$ 97,00",
              },
              {
                icon: "\uD83D\uDCCA",
                title: "TABELA DE ASPECTOS DETALHADA",
                items: [
                  "Todos os aspectos identificados",
                  "Orbes exatas (grau de intensidade)",
                  "Interpretação de cada aspecto",
                  "Como usar aspectos a seu favor",
                  "Referência rápida profissional",
                ],
                value: "R$ 67,00",
              },
              {
                icon: "\uD83C\uDFAF",
                title: 'GUIA PRÁTICO "COMO USAR SEU MAPA"',
                items: [
                  "Interpretação passo a passo",
                  "Aplicação nas decisões diárias",
                  "Exercícios de autoconhecimento",
                  "Como consultar o mapa",
                  "Glossário de termos astrológicos",
                ],
                value: "R$ 47,00",
              },
              {
                icon: "\uD83D\uDCBB",
                title: "ACESSO DIGITAL VITALÍCIO",
                items: [
                  "PDF de alta qualidade",
                  "Download ilimitado",
                  "Acesso para sempre",
                  "Sem mensalidade ou renovação",
                  "Consulte quando quiser",
                ],
                value: "R$ 27,00",
              },
              {
                icon: "\uD83D\uDCF1",
                title: "VERSÃO PARA CELULAR OTIMIZADA",
                items: [
                  "Layout responsivo para mobile",
                  "Leitura confortável no smartphone",
                  "Leve para qualquer lugar",
                  "Consulta rápida a qualquer momento",
                ],
                value: "R$ 37,00",
              },
            ].map((item, index) => (
              <div key={index} className="bg-gradient-to-br from-night-blue via-deep-purple to-night-blue p-4 rounded-xl shadow-2xl border-2 border-vibrant-gold/50 hover:border-vibrant-gold transition-all duration-300 hover:shadow-xl hover:shadow-vibrant-gold/10 relative overflow-hidden group">
                {/* Premium shine effect */}
                <div className="absolute top-0 right-0 w-28 h-28 bg-gradient-to-br from-vibrant-gold/20 to-transparent rounded-bl-full group-hover:from-vibrant-gold/30 transition-all duration-300"></div>
                {/* Number badge */}
                <div className="absolute top-3 left-3 w-7 h-7 bg-gradient-to-br from-vibrant-gold to-elegant-gold rounded-full flex items-center justify-center text-night-blue text-xs font-bold shadow-lg">
                  {index + 1}
                </div>
                <div className="relative ml-8">
                  <h3 className="font-bold text-white mb-2 text-sm md:text-base">
                    {item.title}
                  </h3>
                  <ul className="text-xs md:text-sm text-white/80 space-y-1.5 mb-3">
                    {item.items.map((listItem, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <span className="text-vibrant-gold text-xs mt-0.5">&#10003;</span>
                        <span>{listItem}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="flex justify-end">
                    <span className="bg-gradient-to-r from-vibrant-gold to-elegant-gold text-night-blue text-sm font-bold px-3 py-1 rounded-lg">
                      {item.value}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Divider */}
          <div className="border-t-2 border-dashed border-elegant-gold my-6 md:my-10 max-w-2xl mx-auto" />

          {/* Bonuses */}
          <div className="max-w-2xl mx-auto">
            <div className="text-center mb-4">
              <span className="inline-block bg-gradient-to-r from-urgency-red to-vibrant-gold text-white px-4 py-1 rounded-full text-sm font-bold animate-pulse">
                &#127873; BÔNUS BLACK FRIDAY
              </span>
            </div>

            <div className="space-y-3">
              {[
                {
                  title: "Mapa de Compatibilidade Amorosa",
                  desc: "Descubra seu tipo ideal e dinâmicas relacionais",
                  value: "R$ 127,00",
                },
                {
                  title: "Guia de Vocação Profissional",
                  desc: "Identifique talentos e caminhos de carreira",
                  value: "R$ 97,00",
                },
                {
                  title: "Suporte Email 30 Dias",
                  desc: "Tire dúvidas com astrólogos",
                  value: "R$ 70,00",
                },
              ].map((bonus, index) => (
                <div
                  key={index}
                  className="bg-gradient-to-r from-night-blue to-deep-purple p-3 rounded-xl flex justify-between items-center border border-vibrant-gold/50 shadow-md hover:shadow-lg transition-all duration-300"
                >
                  <div>
                    <p className="font-semibold text-sm text-white">
                      <span className="text-vibrant-gold" role="img" aria-label="estrela">
                        &#10024;
                      </span>{" "}
                      {bonus.title}
                    </p>
                    <p className="text-xs text-white/70">{bonus.desc}</p>
                  </div>
                  <div className="text-right ml-3">
                    <p className="text-vibrant-gold font-bold text-xs whitespace-nowrap line-through opacity-60">
                      {bonus.value}
                    </p>
                    <p className="text-guarantee-green font-bold text-xs whitespace-nowrap">
                      GRÁTIS
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Value Box - Black Friday Premium */}
          <div className="relative bg-gradient-to-br from-black via-gray-900 to-black border-4 border-vibrant-gold rounded-2xl p-5 mt-6 max-w-lg mx-auto text-center overflow-hidden">
            {/* Black Friday Tag */}
            <div className="absolute -top-1 -right-8 bg-urgency-red text-white text-xs font-bold py-1 px-8 rotate-45">
              BLACK FRIDAY
            </div>

            <p className="text-white/60 mb-1 text-xs">
              VALOR TOTAL:{" "}
              <span className="line-through">R$ 1.120,00</span>
            </p>
            <div className="bg-gradient-to-r from-vibrant-gold to-elegant-gold bg-clip-text text-transparent">
              <p className="text-4xl md:text-5xl font-bold mb-1">
                R$ 97
              </p>
            </div>
            <p className="text-white/80 text-sm mb-2">
              à vista ou 12x de R$ 10,03
            </p>
            <div className="bg-urgency-red/20 border border-urgency-red rounded-lg py-2 px-3">
              <p className="text-urgency-red font-bold text-sm">
                &#128293; ECONOMIZE R$ 1.023 (91% OFF) &#128293;
              </p>
            </div>
          </div>

          {/* Price Comparison */}
          <div className="text-center mt-6 text-gray-600 text-sm">
            <p className="mb-2">Menos que o preço de:</p>
            <p>
              <span role="img" aria-label="cafe">
                &#9749;
              </span>{" "}
              10 cafés no Starbucks |{" "}
              <span role="img" aria-label="pizza">
                &#127829;
              </span>{" "}
              1 pizza delivery |{" "}
              <span role="img" aria-label="cinema">
                &#127916;
              </span>{" "}
              2 ingressos de cinema
            </p>
            <p className="font-semibold mt-2 text-mystic-purple">
              Mas você usa pela VIDA TODA.
            </p>
          </div>

          <CTAButton className="mt-8" />
        </div>
      </section>

      {/* SECTION 5: SOCIAL PROOF */}
      <section className="bg-deep-purple section-padding text-white">
        <div className="container-max">
          <h2 className="font-playfair text-2xl md:text-3xl font-bold text-center mb-6 md:mb-10">
            Por Que 10.374+ Pessoas
            <br />
            Confiam no Mapa Astral da Alma
          </h2>

          {/* Stats Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6 md:mb-10 max-w-2xl mx-auto">
            {[
              { value: "10.374+", label: "mapas entregues" },
              { value: "98%", label: "satisfação" },
              { value: "4.9/5", label: "estrelas" },
              { value: "15+", label: "anos experiência" },
            ].map((stat, index) => (
              <div
                key={index}
                className="bg-gradient-to-br from-black/50 to-gray-900/50 backdrop-blur-sm p-3 rounded-xl text-center border-2 border-vibrant-gold/50 shadow-lg hover:border-vibrant-gold transition-all duration-300"
              >
                <p className="text-xl md:text-2xl font-bold bg-gradient-to-r from-vibrant-gold to-elegant-gold bg-clip-text text-transparent">
                  {stat.value}
                </p>
                <p className="text-xs text-white/80">{stat.label}</p>
              </div>
            ))}
          </div>

          {/* Testimonials */}
          <div className="space-y-4 max-w-2xl mx-auto">
            {[
              {
                stars: 5,
                title: "A precisão dos graus mudou tudo",
                text: "Já tinha feito mapa gratuito antes. Mas quando vi meu Sol a 28° de Escorpião, TUDO fez sentido. Os 28° explicam PERFEITAMENTE minha personalidade!",
                author: "Carla R.",
                role: "Designer, 32 anos",
                location: "São Paulo, SP",
              },
              {
                stars: 5,
                title: "50 páginas que valem ouro",
                text: "Não é um 'resuminho'. É um LIVRO sobre mim. Leio há 2 anos e sempre encontro algo novo dependendo do que estou vivendo. Melhor investimento de R$ 97 que já fiz!",
                author: "Roberto F.",
                role: "Empresário, 45 anos",
                location: "Belo Horizonte, MG",
              },
              {
                stars: 5,
                title: "Presenteei minha mãe em espanhol",
                text: "Minha mãe mora na Espanha há 10 anos. Poder enviar o mapa dela em ESPANHOL foi PERFEITO. Ela chorou de emoção lendo sobre a missão de vida dela. Melhor presente que já dei!",
                author: "Juliana M.",
                role: "Advogada, 38 anos",
                location: "Curitiba, PR",
              },
              {
                stars: 5,
                title: "A tabela de aspectos é ouro puro",
                text: "Sou estudante de astrologia. A tabela completa de aspectos com ORBES é algo que só vejo em software profissional de R$ 500+. Ter isso incluído no mapa é incrível!",
                author: "Marcos L.",
                role: "Professor, 41 anos",
                location: "Porto Alegre, RS",
              },
              {
                stars: 5,
                title: "Mudei de carreira seguindo o mapa",
                text: "O Mapa da Alma revelou talentos criativos que eu ignorava há anos. Trabalhei 12 anos em TI odiando. Hoje sou designer gráfica e NUNCA fui tão realizada!",
                author: "Patrícia S.",
                role: "Designer, 36 anos",
                location: "Rio de Janeiro, RJ",
              },
              {
                stars: 5,
                title: "Salvou meu relacionamento",
                text: "Descobri porque eu e meu marido brigávamos tanto. O mapa mostrou incompatibilidades que aprendi a trabalhar. 3 anos depois, nosso casamento está MUITO melhor!",
                author: "Ana Paula T.",
                role: "Terapeuta, 42 anos",
                location: "Florianópolis, SC",
              },
            ].map((testimonial, index) => (
              <div key={index} className="bg-gradient-to-br from-white to-gray-50 p-4 rounded-xl shadow-lg border-l-4 border-vibrant-gold">
                <div className="text-vibrant-gold mb-2 text-sm tracking-wider">
                  {"★".repeat(testimonial.stars)}
                </div>
                <h4 className="font-bold text-night-blue mb-1 text-sm">
                  &quot;{testimonial.title}&quot;
                </h4>
                <p className="text-gray-600 text-xs mb-3 italic">
                  &quot;{testimonial.text}&quot;
                </p>
                <div className="text-xs border-t border-gray-200 pt-2 mt-2">
                  <p className="font-semibold text-night-blue">
                    {testimonial.author}
                  </p>
                  <p className="text-gray-500">{testimonial.role} • {testimonial.location}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Credentials Box */}
          <div className="bg-gradient-to-br from-black via-gray-900 to-black border-2 border-vibrant-gold p-5 rounded-2xl mt-6 max-w-2xl mx-auto shadow-2xl relative overflow-hidden">
            {/* Gold shine effect */}
            <div className="absolute top-0 left-0 w-32 h-32 bg-gradient-to-br from-vibrant-gold/20 to-transparent rounded-br-full"></div>

            <div className="relative">
              <h3 className="font-bold text-lg mb-4 text-center">
                <span className="bg-gradient-to-r from-vibrant-gold to-elegant-gold bg-clip-text text-transparent">
                  <span role="img" aria-label="graduacao">
                    &#127891;
                  </span>{" "}
                  CRIADO POR ESPECIALISTAS CERTIFICADOS
                </span>
              </h3>
              <ul className="space-y-2 text-white/90 text-sm">
                <li className="flex items-center gap-2">
                  <span className="text-vibrant-gold">&#10003;</span> 15+ anos de experiência em astrologia
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-vibrant-gold">&#10003;</span> Certificação Internacional
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-vibrant-gold">&#10003;</span> 10.000+ consultas realizadas
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-vibrant-gold">&#10003;</span> Metodologia Luz & Sombra (não fatalista)
                </li>
              </ul>
              <div className="mt-4 bg-white/10 p-3 rounded-xl">
                <p className="text-xs italic text-vibrant-gold text-center font-medium">
                  &quot;Cada mapa é revisado por astrólogo certificado.&quot;
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 5.5: ASTROLOGERS TEAM */}
      <section className="bg-gradient-to-b from-white to-gray-50 section-padding">
        <div className="container-max">
          {/* Header */}
          <div className="text-center mb-8">
            <span className="inline-block bg-gradient-to-r from-mystic-purple to-deep-purple text-white px-4 py-1 rounded-full text-sm font-bold mb-3">
              EXPERTISE PROFISSIONAL
            </span>
            <h2 className="font-playfair text-2xl md:text-3xl font-bold text-night-blue mb-4">
              INTERPRETAÇÕES PROFISSIONAIS VALIDADAS<br />POR DÉCADAS DE EXPERIÊNCIA
            </h2>
            <p className="text-base text-gray-700 max-w-3xl mx-auto leading-relaxed">
              Seu mapa astral merece mais do que algoritmos genéricos. Enquanto outros sites entregam relatórios automáticos e superficiais, nossas interpretações foram cuidadosamente desenvolvidas por três dos mais respeitados astrólogos certificados internacionalmente.
            </p>
            <p className="text-base text-gray-700 max-w-3xl mx-auto mt-3 leading-relaxed">
              Cada insight, cada análise, cada palavra foi elaborada com a profundidade que apenas décadas de prática e milhares de mapas estudados podem proporcionar. <strong>Não é inteligência artificial. É inteligência ancestral aplicada à sua vida.</strong>
            </p>
          </div>

          {/* Stats Box */}
          <div className="bg-gradient-to-r from-night-blue to-deep-purple text-white p-6 rounded-2xl max-w-2xl mx-auto mb-10 text-center border-2 border-vibrant-gold/50">
            <p className="text-lg font-semibold mb-2">Quando você recebe seu Mapa Astral Completo, está acessando:</p>
            <div className="grid grid-cols-2 gap-4 mt-4">
              <div>
                <p className="text-3xl font-bold text-vibrant-gold">60+</p>
                <p className="text-sm">Anos de Experiência Combinada</p>
              </div>
              <div>
                <p className="text-3xl font-bold text-vibrant-gold">12.700+</p>
                <p className="text-sm">Mapas Interpretados</p>
              </div>
            </div>
          </div>

          {/* Astrologers Cards */}
          <div className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {/* Astrologer 1 - Brasil */}
            <div className="bg-white rounded-2xl shadow-lg overflow-hidden border-2 border-elegant-gold/30 hover:shadow-xl transition-all duration-300">
              <div className="bg-gradient-to-r from-vibrant-gold to-elegant-gold p-4 text-center">
                <div className="w-24 h-24 mx-auto bg-white rounded-full overflow-hidden mb-2 border-2 border-night-blue/20">
                  <img src="/images/helena.jpeg" alt="Dra. Helena Carvalho Santos" className="w-full h-full object-cover" />
                </div>
                <h3 className="font-playfair text-xl font-bold text-night-blue">Dra. Helena Carvalho Santos</h3>
                <p className="text-sm text-night-blue/80">Astróloga e Terapeuta Holística</p>
              </div>
              <div className="p-5">
                <div className="mb-3">
                  <p className="text-xs font-bold text-mystic-purple mb-1">FORMAÇÃO:</p>
                  <ul className="text-xs text-gray-600 space-y-1">
                    <li>• Pós-graduada em Astrologia Psicológica</li>
                    <li>• Astrologia Védica - Instituto Ashram</li>
                    <li>• Certificação Internacional em Astrologia Evolutiva</li>
                  </ul>
                </div>
                <div className="mb-3">
                  <p className="text-xs font-bold text-mystic-purple mb-1">EXPERIÊNCIA:</p>
                  <p className="text-sm font-semibold text-vibrant-gold">18 anos | 3.500+ consulentes</p>
                </div>
                <div>
                  <p className="text-xs font-bold text-mystic-purple mb-1">ESPECIALIDADES:</p>
                  <p className="text-xs text-gray-600">Astrologia Psicológica • Sinastria • Trânsitos</p>
                </div>
              </div>
            </div>

            {/* Astrologer 2 - USA */}
            <div className="bg-white rounded-2xl shadow-lg overflow-hidden border-2 border-elegant-gold/30 hover:shadow-xl transition-all duration-300">
              <div className="bg-gradient-to-r from-vibrant-gold to-elegant-gold p-4 text-center">
                <div className="w-24 h-24 mx-auto bg-white rounded-full overflow-hidden mb-2 border-2 border-night-blue/20">
                  <img src="/images/michael anderson.jpeg" alt="Dr. Michael Anderson" className="w-full h-full object-cover" />
                </div>
                <h3 className="font-playfair text-xl font-bold text-night-blue">Dr. Michael Anderson</h3>
                <p className="text-sm text-night-blue/80">Astrólogo e Conselheiro Evolucionário</p>
              </div>
              <div className="p-5">
                <div className="mb-3">
                  <p className="text-xs font-bold text-mystic-purple mb-1">FORMAÇÃO:</p>
                  <ul className="text-xs text-gray-600 space-y-1">
                    <li>• Mestrado - Kepler College</li>
                    <li>• Certificado ISAR CAP</li>
                    <li>• Estudos em Astrologia Helenística</li>
                  </ul>
                </div>
                <div className="mb-3">
                  <p className="text-xs font-bold text-mystic-purple mb-1">EXPERIÊNCIA:</p>
                  <p className="text-sm font-semibold text-vibrant-gold">22 anos | 4.200+ consulentes</p>
                </div>
                <div>
                  <p className="text-xs font-bold text-mystic-purple mb-1">ESPECIALIDADES:</p>
                  <p className="text-xs text-gray-600">Astrologia Evolutiva • Padrões Kármicos • Propósito da Alma</p>
                </div>
              </div>
            </div>

            {/* Astrologer 3 - Spain */}
            <div className="bg-white rounded-2xl shadow-lg overflow-hidden border-2 border-elegant-gold/30 hover:shadow-xl transition-all duration-300">
              <div className="bg-gradient-to-r from-vibrant-gold to-elegant-gold p-4 text-center">
                <div className="w-24 h-24 mx-auto bg-white rounded-full overflow-hidden mb-2 border-2 border-night-blue/20">
                  <img src="/images/isabel.jpeg" alt="Mestra Isabel Rodríguez Luna" className="w-full h-full object-cover" />
                </div>
                <h3 className="font-playfair text-xl font-bold text-night-blue">Mestra Isabel Rodríguez Luna</h3>
                <p className="text-sm text-night-blue/80">Astróloga e Consultora Espiritual</p>
              </div>
              <div className="p-5">
                <div className="mb-3">
                  <p className="text-xs font-bold text-mystic-purple mb-1">FORMAÇÃO:</p>
                  <ul className="text-xs text-gray-600 space-y-1">
                    <li>• Mestrado - Escola de Barcelona</li>
                    <li>• Diplomada em Astrologia Kármica</li>
                    <li>• Certificação em Astrologia Védica</li>
                  </ul>
                </div>
                <div className="mb-3">
                  <p className="text-xs font-bold text-mystic-purple mb-1">EXPERIÊNCIA:</p>
                  <p className="text-sm font-semibold text-vibrant-gold">20 anos | 5.000+ consulentes</p>
                </div>
                <div>
                  <p className="text-xs font-bold text-mystic-purple mb-1">ESPECIALIDADES:</p>
                  <p className="text-xs text-gray-600">Astrologia Humanista • Mapa Evolutivo • Revolução Solar</p>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Quote */}
          <div className="mt-10 max-w-3xl mx-auto">
            <div className="bg-gradient-to-r from-mystic-purple/10 to-deep-purple/10 border-l-4 border-mystic-purple p-6 rounded-r-xl">
              <p className="text-gray-700 italic text-center">
                &quot;Nossos especialistas dedicaram suas vidas a compreender a linguagem dos astros para que você possa compreender a linguagem da sua alma.&quot;
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 6: URGENCY & SCARCITY - Black Friday */}
      <section className="bg-gradient-to-b from-black via-gray-900 to-black section-padding text-white relative overflow-hidden">
        {/* Animated background */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,_rgba(239,68,68,0.1),_transparent_50%)]"></div>

        <div className="container-max relative z-10">
          <div className="text-center mb-6">
            <span className="inline-block bg-urgency-red text-white px-4 py-1 rounded-full text-sm font-bold mb-3 animate-pulse">
              &#128293; BLACK FRIDAY &#128293;
            </span>
            <h2 className="font-playfair text-xl md:text-2xl font-bold">
              OFERTA TERMINA EM:
            </h2>
          </div>

          {/* Countdown - Destacado */}
          <div className="flex justify-center mb-6">
            <CountdownTimer />
          </div>

          {/* Weekly Status - Premium */}
          <div className="bg-gradient-to-br from-urgency-red/20 to-black border-2 border-urgency-red rounded-2xl p-4 max-w-lg mx-auto text-center">
            <p className="font-bold mb-2 text-sm text-white/80">
              &#128202; STATUS DESTA SEMANA:
            </p>
            <p className="mb-2 text-sm">&#9989; 12 mapas já solicitados</p>
            <p className="text-vibrant-gold font-bold text-2xl mb-3 animate-pulse">
              &#9888;&#65039; RESTAM APENAS 3 VAGAS
            </p>

            {/* Progress Bar */}
            <div className="w-full bg-white/10 rounded-full h-4 mb-3 overflow-hidden">
              <div
                className="bg-gradient-to-r from-vibrant-gold to-urgency-red h-4 rounded-full animate-pulse"
                style={{ width: "80%" }}
              ></div>
            </div>

            <p className="text-xs text-white/50">
              Próxima disponibilidade: 22 de Dezembro
            </p>
          </div>

          {/* Price Box */}
          <div className="text-center mt-6">
            <p className="text-white/50 line-through text-sm">De R$ 1.120,00</p>
            <div className="bg-gradient-to-r from-vibrant-gold to-elegant-gold bg-clip-text text-transparent">
              <p className="text-4xl md:text-5xl font-bold">
                R$ 97,00
              </p>
            </div>
            <p className="text-white/70 text-sm mt-1">
              à vista ou 12x de R$ 10,03            </p>
          </div>

          <p className="text-center text-xs text-urgency-red mt-4 font-semibold">
            &#9888; Após Black Friday: R$ 297,00
          </p>
        </div>
      </section>

      {/* SECTION 7: GUARANTEE */}
      <section id="garantia" className="bg-gradient-to-br from-guarantee-green via-emerald-600 to-guarantee-green section-padding text-white relative overflow-hidden">
        {/* Background pattern */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_70%,_rgba(255,255,255,0.1),_transparent_50%)]"></div>

        <div className="container-max relative z-10">
          <h2 className="font-playfair text-xl md:text-2xl font-bold text-center mb-6">
            Garantia &quot;Revelação Total&quot;
          </h2>

          {/* Guarantee Seal */}
          <div className="flex justify-center mb-6">
            <div className="w-28 h-28 md:w-32 md:h-32 rounded-full border-4 border-vibrant-gold bg-gradient-to-br from-white to-gray-100 flex flex-col items-center justify-center shadow-2xl text-night-blue">
              <p className="font-bold text-xs text-guarantee-green">GARANTIA</p>
              <p className="text-2xl md:text-3xl font-bold">7</p>
              <p className="text-xs font-bold">DIAS</p>
            </div>
          </div>

          {/* Guarantee Box */}
          <div className="bg-gradient-to-br from-white to-gray-50 text-night-blue rounded-2xl p-5 max-w-lg mx-auto shadow-2xl border-2 border-vibrant-gold/30">
            <h3 className="font-bold text-lg mb-3 text-center">
              &#128737;&#65039; VOCÊ NÃO CORRE NENHUM RISCO
            </h3>

            <p className="mb-3 text-sm">
              Se seu Mapa não revelar pelo menos <strong>3 PADRÕES</strong> que você reconhece como:
            </p>

            <p className="text-lg font-bold text-center mb-3">
              <span className="bg-gradient-to-r from-mystic-purple to-deep-purple bg-clip-text text-transparent">
                &quot;Nossa, é EXATAMENTE isso!&quot;
              </span>
            </p>

            <p className="mb-3 text-sm">...nos primeiros 7 dias, devolvemos:</p>

            <ul className="space-y-2 mb-4 text-sm">
              <li className="font-semibold bg-guarantee-green/10 p-2 rounded-lg">&#9989; 100% do seu dinheiro</li>
            </ul>

            <div className="bg-gradient-to-r from-guarantee-green to-emerald-500 text-white p-3 rounded-xl text-center">
              <p className="font-bold text-lg">
                Você NÃO PODE PERDER.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 8: FAQ */}
      <section id="faq" className="bg-gradient-to-b from-gray-100 to-white section-padding">
        <div className="container-max">
          <div className="text-center mb-6">
            <span className="inline-block bg-gradient-to-r from-night-blue to-deep-purple text-white px-4 py-1 rounded-full text-sm font-bold mb-3">
              TIRE SUAS DÚVIDAS
            </span>
            <h2 className="font-playfair text-xl md:text-2xl font-bold text-night-blue">
              Perguntas Frequentes
            </h2>
          </div>

          <div className="max-w-2xl mx-auto">
            <Accordion type="single" collapsible className="space-y-2">
              {[
                {
                  q: "Como sei que é preciso?",
                  a: "Usamos as mesmas efemérides (tabelas astronômicas) que observatórios profissionais. Precisão de segundos de grau.\n\nNossos cálculos são certificados e validados por software profissional usado por astrólogos do mundo todo.",
                },
                {
                  q: "E se eu não souber o horário exato?",
                  a: "É importante fornecer o horário EXATO de nascimento para garantir a precisão máxima do seu mapa.\n\nO horário exato está na certidão de nascimento ou pode ser obtido no cartório onde você foi registrado.\n\n⚠️ Importante: Horários aproximados podem comprometer a precisão do Ascendente e das Casas Astrológicas, que são elementos fundamentais da análise.\n\nSe você não tiver o horário exato, recomendamos solicitar sua certidão de nascimento atualizada antes de adquirir o mapa.",
                },
                {
                  q: "Qual a diferença para apps gratuitos?",
                  a: "Apps mostram só posições básicas. Nós interpretamos o que cada posição SIGNIFICA para sua vida específica.\n\nÉ a diferença entre ver um termômetro marcando 38°C e um médico te explicando o que fazer com essa informação.\n\nApps: dados brutos\nMapa da Alma: interpretação profunda + caminhos de ação",
                },
                {
                  q: "Por que pagar se existem mapas grátis?",
                  a: "Mapas gratuitos são GPS básico que te diz só a cidade.\n\nO Mapa Astral da Alma é GPS profissional com:\n✅ Posição EXATA em graus e minutos\n✅ Todas as rotas mapeadas (tabela de aspectos)\n✅ Previsão de trânsito (próximos 12 meses)\n✅ Revisão humana de astrólogo certificado\n\nÉ conhecimento transformador, não informação genérica.",
                },
                {
                  q: "50 páginas não é demais?",
                  a: "Sua vida é complexa. Sua alma é profunda. Por que seu mapa seria simplificado?\n\nAlém disso:\n✓ Tem índice navegável\n✓ Seções claras e organizadas\n✓ Pode ler aos poucos\n✓ Sempre terá para consultar\n\nÉ como ter uma enciclopédia sobre VOCÊ.",
                },
                {
                  q: "Quanto tempo para receber?",
                  a: "Entrega em até 48 horas úteis por email, em formato PDF de alta qualidade.\n\nApós o pagamento:\n1. Confirmação imediata\n2. Email com escolha do idioma\n3. Seu mapa completo em até 48h",
                },
                {
                  q: "Como funciona a escolha do idioma?",
                  a: "Após o pagamento, você recebe email perguntando qual idioma prefere:\n\n🇧🇷 Português (Brasil)\n🇺🇸 English\n🇪🇸 Español\n\nSeu mapa será gerado no idioma escolhido!\n\n💡 EXTRA: Quer em 2 idiomas? Adicione por +R$ 47",
                },
                {
                  q: "É científico ou crendice?",
                  a: "A Astrologia é um sistema simbólico milenar baseado em cálculos matemáticos PRECISOS das posições planetárias.\n\nGrandes pensadores como Carl Jung reconheceram seu valor para autoconhecimento.\n\nDISCLAIMER: Este é um produto de entretenimento e desenvolvimento pessoal. Não substitui orientação médica ou psicológica profissional.",
                },
                {
                  q: "Meus dados estão seguros?",
                  a: "100%! Seguimos rigorosamente a LGPD:\n\n✅ Dados criptografados\n✅ Usados APENAS para seu mapa\n✅ Nunca compartilhados com terceiros\n✅ Você pode solicitar exclusão a qualquer momento\n\nSua privacidade é sagrada.",
                },
                {
                  q: "Posso presentear alguém?",
                  a: "SIM! O Mapa da Alma é o presente mais especial!\n\nNo checkout você pode:\n✓ Informar dados de outra pessoa\n✓ Escolher o idioma que ela prefere\n✓ Receber o mapa e entregar você mesma\n\nPerfeito para aniversários, Natal, datas especiais!",
                },
                {
                  q: "Posso parcelar?",
                  a: "SIM! Aceitamos:\n\n💳 12x de R$ 9,70 sem juros (cartão)\n💰 PIX à vista (R$ 97,00)\n🏦 Boleto à vista (R$ 97,00)\n\nTodos os pagamentos são 100% seguros.",
                },
                {
                  q: "E a garantia, como funciona?",
                  a: 'Se nos primeiros 7 dias você não reconhecer pelo menos 3 padrões como "é exatamente isso!", devolvemos:\n\n✅ 100% do seu dinheiro\n\nSem burocracia. Sem perguntas. Basta enviar um email.',
                },
              ].map((faq, index) => (
                <AccordionItem
                  key={index}
                  value={`faq-${index}`}
                  className="bg-gradient-to-r from-white to-gray-50 border-2 border-elegant-gold/30 rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-all duration-300"
                >
                  <AccordionTrigger className="px-3 py-3 hover:no-underline text-left text-sm hover:bg-vibrant-gold/5">
                    <span className="flex items-center gap-2">
                      <span className="bg-gradient-to-r from-vibrant-gold to-elegant-gold bg-clip-text text-transparent font-bold">?</span>
                      <span className="text-night-blue font-medium">&quot;{faq.q}&quot;</span>
                    </span>
                  </AccordionTrigger>
                  <AccordionContent className="px-3 pb-3 text-gray-600 whitespace-pre-line text-xs bg-night-blue/5">
                    {faq.a}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </section>

      {/* SECTION 9: FINAL CTA - Black Friday */}
      <section
        id="checkout"
        className="bg-gradient-to-b from-deep-purple via-night-blue to-black relative section-padding text-white"
      >
        <StarsBackground />

        <div className="container-max relative z-10">
          {/* Black Friday Header */}
          <div className="text-center mb-6">
            <span className="inline-block bg-gradient-to-r from-urgency-red to-vibrant-gold text-white px-6 py-2 rounded-full text-sm font-bold mb-4 animate-pulse">
              &#128293; ÚLTIMA CHANCE - BLACK FRIDAY &#128293;
            </span>
            <h2 className="font-playfair text-xl md:text-2xl font-bold">
              Sua Alma Está Chamando.
              <br />
              Está na Hora de Responder.
            </h2>
          </div>

          <div className="text-center text-white/90 mb-6 max-w-md mx-auto">
            <p className="mb-3 text-sm">Imagine acordar amanhã sabendo:</p>
            <ul className="space-y-1 text-left text-sm">
              <li>&#10003; Qual é seu verdadeiro propósito</li>
              <li>&#10003; Seus talentos únicos</li>
              <li>&#10003; Os melhores momentos para decisões</li>
              <li>&#10003; Como melhorar relacionamentos</li>
            </ul>
            <p className="mt-3 font-semibold text-sm">
              É o que 10.374 pessoas já descobriram.
            </p>
          </div>

          {/* Summary Box */}
          <div className="bg-white/10 backdrop-blur-sm p-4 rounded-2xl max-w-md mx-auto mb-6">
            <ul className="grid grid-cols-2 gap-1 text-xs">
              <li>&#9989; 70+ páginas</li>
              <li>&#9989; Mandala HD</li>
              <li>&#9989; Tabela aspectos</li>
              <li>&#9989; Guia prático</li>
              <li>&#9989; 3 idiomas</li>
              <li>&#9989; Acesso vitalício</li>
              <li>&#9989; 3 bônus (R$ 294)</li>
              <li>&#9989; Garantia 7 dias</li>
            </ul>
            <p className="text-center mt-3 text-white/60 line-through text-xs">
              VALOR TOTAL: R$ 1.120
            </p>
          </div>

          {/* Price - Premium Black Friday */}
          <div className="text-center mb-4">
            <p className="text-white/50 line-through text-sm">De R$ 1.120,00</p>
            <div className="bg-gradient-to-r from-vibrant-gold to-elegant-gold bg-clip-text text-transparent">
              <p className="text-4xl md:text-5xl font-bold">
                R$ 97,00
              </p>
            </div>
            <p className="text-white/80 text-sm">
              à vista ou 12x de R$ 10,03            </p>
          </div>

          {/* Countdown */}
          <div className="flex justify-center mb-4">
            <CountdownTimer />
          </div>

          {/* Urgency Alert */}
          <div className="bg-gradient-to-r from-urgency-red/30 to-vibrant-gold/30 border border-urgency-red rounded-xl p-3 text-center max-w-sm mx-auto mb-4 animate-pulse">
            <p className="font-bold text-sm">
              &#9888;&#65039; ÚLTIMAS 3 VAGAS - BLACK FRIDAY
            </p>
          </div>

          {/* Final CTA */}
          <a
            href="#"
            className="relative block text-center w-full max-w-sm mx-auto bg-gradient-to-r from-vibrant-gold via-yellow-400 to-vibrant-gold text-black font-bold text-lg py-5 px-8 rounded-xl transition-all duration-300 hover:scale-105 hover:shadow-2xl active:scale-95 animate-pulse-glow"
          >
            &#128293; GARANTIR MEU MAPA AGORA
          </a>

          {/* Trust Badges */}
          <div className="flex flex-wrap justify-center gap-2 mt-4 text-xs text-white/70">
            <span>&#128274; Seguro</span>
            <span>&#9989; Garantia 7d</span>
            <span>&#127758; 3 idiomas</span>
            <span>&#11088; 10.374+</span>
          </div>

          {/* Final Note */}
          <p className="text-center text-xs text-white/50 mt-4 max-w-sm mx-auto">
            &#128161; Entrega em 48h. Risco zero.
          </p>
        </div>
      </section>

      {/* SECTION 10: FOOTER */}
      <footer className="bg-night-blue text-white py-8 px-4 pb-24 md:pb-8">
        <div className="container-max">
          {/* Logo */}
          <div className="text-center mb-4">
            <p className="text-xl font-playfair text-elegant-gold">
              &#127769; MAPA ASTRAL DA ALMA
            </p>
          </div>

          {/* Links */}
          <div className="flex flex-wrap justify-center gap-3 text-xs text-center mb-4">
            <button onClick={() => setModalOpen('privacidade')} className="hover:text-elegant-gold transition">Privacidade</button>
            <button onClick={() => setModalOpen('termos')} className="hover:text-elegant-gold transition">Termos</button>
            <a href="#garantia" className="hover:text-elegant-gold transition">Reembolso</a>
            <a href="#faq" className="hover:text-elegant-gold transition">FAQ</a>
          </div>

          {/* Contact */}
          <div className="text-center text-xs text-white/80 mb-4">
            <p>&#128231; astrologia.psa@gmail.com</p>
          </div>

          {/* Divider */}
          <div className="w-16 h-px bg-elegant-gold mx-auto mb-4" />

          {/* Disclaimer */}
          <p className="text-center text-xs text-white/60 mb-4 max-w-sm mx-auto">
            DISCLAIMER: Produto de entretenimento e desenvolvimento pessoal.
            Não substitui orientação profissional.
          </p>

          {/* Copyright */}
          <div className="text-center text-xs text-white/50">
            <p>© 2025 Mapa Astral da Alma</p>
            <p className="mt-1">Desenvolvido por Mapa da Alma</p>
          </div>
        </div>
      </footer>
    </main>
  );
}
