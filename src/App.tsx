/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { MessageCircle, Glasses, Sun, Cpu, ArrowRight, Instagram, Phone, ChevronLeft, ChevronRight, MapPin, User, Mail } from "lucide-react";

export default function App() {
  const brands = [
    "Polaroid", "Guess", "Carrera", "David Beckham", 
    "Ana Hickmann", "Tommy Hilfiger", "Persol",
    "Adidas", "HB", "Timbeland", "Ermenigildo Zegna", "Max&CO"
  ];

  const whatsappUrl = "https://wa.me/5515991827357";

  const jdImages = [
    "https://i.postimg.cc/pV3bL92v/jd-1.png",
    "https://i.postimg.cc/3rXCdVhD/JD-2.png",
    "https://i.postimg.cc/YCrwJ5rN/JD-ESPORTIVA.png"
  ];

  const [currentJdIndex, setCurrentJdIndex] = useState(0);

  const nextJdImage = () => {
    setCurrentJdIndex((prev) => (prev + 1) % jdImages.length);
  };

  const prevJdImage = () => {
    setCurrentJdIndex((prev) => (prev - 1 + jdImages.length) % jdImages.length);
  };

  useEffect(() => {
    const timer = setInterval(nextJdImage, 5000);
    return () => clearInterval(timer);
  }, []);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <div className="min-h-screen bg-brand-light flex justify-center selection:bg-brand-yellow selection:text-brand-dark">
      <motion.main 
        initial="hidden"
        animate="visible"
        variants={containerVariants}
        className="w-full max-w-[480px] bg-white shadow-xl min-h-screen flex flex-col relative"
      >
        
        {/* 1. HERO (IMPACTO INICIAL) */}
        <section className="relative h-[450px] overflow-hidden">
          <motion.img 
            initial={{ scale: 1.1 }}
            animate={{ scale: 1 }}
            transition={{ duration: 1.5 }}
            src="https://i.postimg.cc/J4qYX9R3/Gemini-Generated-Image-w23wcqw23wcqw23w.png" 
            alt="Óculos Editorial" 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-linear-to-t from-brand-dark/90 via-brand-dark/20 to-transparent" />
          
          <div className="absolute bottom-10 left-8 right-8 text-white">
            <motion.h1 
              variants={itemVariants}
              className="text-3xl font-bold leading-tight mb-3 drop-shadow-lg"
            >
              VEJA O MUNDO COM MAIS CLAREZA E ESTILO
            </motion.h1>
            <motion.p 
              variants={itemVariants}
              className="text-sm opacity-90 mb-6 font-light leading-relaxed"
            >
              Curadoria premium em óculos de grau e solares para quem valoriza visão, conforto e presença.
            </motion.p>
            <motion.a 
              variants={itemVariants}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-brand-yellow text-brand-dark px-6 py-3.5 rounded-full font-bold text-sm shadow-lg hover:bg-yellow-500 transition-colors"
            >
              Fale com um especialista
            </motion.a>
          </div>
        </section>

        {/* 2. SOBRE A ÓTICA LUMAX */}
        <motion.section variants={itemVariants} className="p-8 bg-brand-light/50">
          <div className="flex items-center gap-2 mb-4">
            <div className="h-1 w-12 bg-brand-yellow rounded-full" />
            <h2 className="text-xs font-bold uppercase tracking-widest text-gray-500">Sobre Nós</h2>
          </div>
          <h3 className="text-xl font-bold text-brand-dark mb-4">Mais de 20 anos de excelência</h3>
          <p className="text-sm text-gray-600 leading-relaxed">
            A Óticas Lumax cuida da sua visão com excelência. Trabalhamos com curadoria especializada, 
            selecionando produtos de alta qualidade para garantir conforto visual, estilo e confiança em cada escolha.
          </p>
        </motion.section>

        {/* 3. NOSSOS SERVIÇOS */}
        <section className="p-8">
          <motion.h2 variants={itemVariants} className="text-2xl font-bold text-brand-dark mb-8 text-center">Nossos Serviços</motion.h2>
          
          <div className="grid gap-6">
            <motion.div variants={itemVariants} className="flex gap-4 p-4 rounded-2xl bg-gray-200 hover:shadow-md transition-shadow border border-gray-300/50">
              <div className="bg-brand-yellow/20 p-3 rounded-xl h-fit">
                <Glasses className="w-6 h-6 text-brand-dark" />
              </div>
              <div>
                <h4 className="font-bold text-brand-dark mb-1">Óculos de Grau</h4>
                <ul className="text-sm text-gray-600 space-y-1">
                  <li>• Lentes monofocais</li>
                  <li>• Lentes multifocais</li>
                </ul>
              </div>
            </motion.div>

            <motion.div variants={itemVariants} className="flex gap-4 p-4 rounded-2xl bg-gray-200 hover:shadow-md transition-shadow border border-gray-300/50">
              <div className="bg-brand-yellow/20 p-3 rounded-xl h-fit">
                <Sun className="w-6 h-6 text-brand-dark" />
              </div>
              <div>
                <h4 className="font-bold text-brand-dark mb-1">Óculos de Sol</h4>
                <ul className="text-sm text-gray-600 space-y-1">
                  <li>• Proteção UV</li>
                  <li>• Estilo e sofisticação</li>
                </ul>
              </div>
            </motion.div>

            <motion.div variants={itemVariants} className="flex flex-col gap-4 p-4 rounded-2xl bg-gray-200 hover:shadow-md transition-shadow border border-gray-300/50">
              <div className="flex gap-4">
                <div className="bg-brand-yellow/20 p-3 rounded-xl h-fit">
                  <Cpu className="w-6 h-6 text-brand-dark" />
                </div>
                <div>
                  <h4 className="font-bold text-brand-dark mb-1">Tecnologia de Lentes</h4>
                  <p className="text-xs text-gray-500 mb-3">Trabalhamos com as melhores referências mundiais</p>
                </div>
              </div>
              
              <div className="space-y-4 mt-2">
                <div className="bg-white p-4 rounded-xl border border-gray-100 shadow-xs">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-[10px] font-bold bg-brand-dark text-white px-2 py-0.5 rounded">ESSILOR</span>
                    <span className="text-[10px] text-gray-400 font-medium">🇫🇷 França</span>
                  </div>
                  <p className="text-[11px] text-gray-600 leading-relaxed">
                    Líder mundial em produtos oftálmicos, com uma história que remonta ao século XIX, 
                    enraizada na inovação óptica e consolidada pela fusão com a Luxottica em 2018.
                  </p>
                </div>

                <div className="bg-white p-4 rounded-xl border border-gray-100 shadow-xs">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-[10px] font-bold bg-brand-dark text-white px-2 py-0.5 rounded">HOYA</span>
                    <span className="text-[10px] text-gray-400 font-medium">🇯🇵 Japão</span>
                  </div>
                  <p className="text-[11px] text-gray-600 leading-relaxed">
                    Multinacional com mais de 80 anos de história, referência mundial no desenvolvimento 
                    de lentes de alta tecnologia, tratamentos e componentes ópticos.
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* 4. MARCAS QUE TRABALHAMOS */}
        <section className="p-8 bg-brand-dark text-white">
          <motion.h2 variants={itemVariants} className="text-xl font-bold mb-6 text-center text-brand-yellow">Marcas que trabalhamos</motion.h2>
          <div className="flex flex-wrap justify-center gap-3">
            {brands.map((brand) => (
              <motion.span 
                key={brand}
                whileHover={{ scale: 1.1, color: "#FFC107" }}
                className="text-xs font-medium px-3 py-1 border border-white/20 rounded-full opacity-80 hover:opacity-100 transition-all cursor-default"
              >
                {brand}
              </motion.span>
            ))}
          </div>
        </section>

        {/* 5. DESTAQUE EXCLUSIVO */}
        <section className="p-8">
          <motion.div variants={itemVariants} className="text-center mb-8">
            <h2 className="text-2xl font-bold text-brand-dark mb-2">Destaque Exclusivo</h2>
            <p className="text-sm text-gray-500">Conheça nossa marca exclusiva</p>
          </motion.div>

          <div className="space-y-6">
            <motion.div 
              variants={itemVariants}
              whileHover={{ y: -5 }}
              className="relative overflow-hidden rounded-3xl bg-brand-dark text-white p-6 shadow-xl group"
            >
              <div className="flex flex-col gap-6">
                <div className="w-full aspect-square rounded-2xl overflow-hidden flex items-center justify-center border border-white/10">
                  <img 
                    src="https://i.postimg.cc/63VR4xCC/allievo.png" 
                    alt="Allievo Masculino" 
                    className="w-full h-full object-cover opacity-90 group-hover:opacity-100 transition-opacity duration-500"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="flex-1">
                  <h3 className="text-2xl font-bold mb-1 text-brand-yellow">ALLIEVO</h3>
                  <p className="text-[10px] font-bold uppercase tracking-widest mb-3 opacity-60">Linha Masculina</p>
                  <p className="text-sm leading-relaxed mb-4 text-gray-300">
                    Design sofisticado para homens que valorizam elegância e personalidade.
                  </p>
                  <motion.a 
                    whileHover={{ x: 5 }}
                    href={whatsappUrl}
                    className="inline-flex items-center gap-2 text-brand-yellow font-bold text-sm"
                  >
                    Quero conhecer a coleção <ArrowRight className="w-4 h-4" />
                  </motion.a>
                </div>
              </div>
            </motion.div>

            <motion.div 
              variants={itemVariants}
              whileHover={{ y: -5 }}
              className="relative overflow-hidden rounded-3xl bg-white border-2 border-brand-dark p-6 shadow-xl group"
            >
              <div className="flex flex-col gap-6">
                <div className="w-full aspect-square rounded-2xl overflow-hidden relative border border-gray-100">
                  <AnimatePresence mode="wait">
                    <motion.img 
                      key={jdImages[currentJdIndex]}
                      initial={{ opacity: 0, x: 50 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -50 }}
                      transition={{ duration: 0.5 }}
                      src={jdImages[currentJdIndex]} 
                      alt={`Allievo Feminino ${currentJdIndex + 1}`} 
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                  </AnimatePresence>
                  
                  {/* Carousel Controls */}
                  <div className="absolute inset-0 flex items-center justify-between px-4 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button 
                      onClick={(e) => { e.preventDefault(); prevJdImage(); }}
                      className="p-2 bg-white/80 backdrop-blur-sm rounded-full text-brand-dark shadow-md hover:bg-white transition-colors"
                    >
                      <ChevronLeft className="w-5 h-5" />
                    </button>
                    <button 
                      onClick={(e) => { e.preventDefault(); nextJdImage(); }}
                      className="p-2 bg-white/80 backdrop-blur-sm rounded-full text-brand-dark shadow-md hover:bg-white transition-colors"
                    >
                      <ChevronRight className="w-5 h-5" />
                    </button>
                  </div>

                  {/* Indicators */}
                  <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-1.5">
                    {jdImages.map((_, idx) => (
                      <div 
                        key={idx}
                        className={`h-1.5 rounded-full transition-all duration-300 ${idx === currentJdIndex ? "w-6 bg-brand-dark" : "w-1.5 bg-brand-dark/20"}`}
                      />
                    ))}
                  </div>
                </div>
                <div className="flex-1">
                  <h3 className="text-2xl font-bold mb-1 text-brand-dark">Destefanii Eyewear</h3>
                  <p className="text-[10px] font-bold uppercase tracking-widest mb-3 opacity-60">Linha Feminina</p>
                  <p className="text-sm leading-relaxed mb-4 text-gray-600">
                    Assinada por Julia Destefani, trazendo estilo, autenticidade e delicadeza. 
                    Contamos com a <strong>Linha Clássica</strong> (receituário e solar) e a <strong>Linha Esportiva</strong>.
                  </p>
                  <motion.a 
                    whileHover={{ x: 5 }}
                    href={whatsappUrl}
                    className="inline-flex items-center gap-2 text-brand-dark font-bold text-sm"
                  >
                    Quero conhecer a coleção <ArrowRight className="w-4 h-4" />
                  </motion.a>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* 6. LOCALIZAÇÃO E CADASTRO */}
        <section className="p-8 bg-white">
          <div className="grid gap-12">
            {/* Localização */}
            <motion.div variants={itemVariants} className="text-center">
              <div className="inline-flex p-3 bg-brand-yellow/10 rounded-2xl mb-4">
                <MapPin className="w-8 h-8 text-brand-dark" />
              </div>
              <h2 className="text-2xl font-bold text-brand-dark mb-2">Nossa Localização</h2>
              <p className="text-gray-600">Rua Coronel Levino Ribeiro, Centro, 691</p>
              <p className="text-sm text-gray-400 mt-1">Venha nos visitar e conhecer nossa loja física.</p>
            </motion.div>

            {/* Cadastro */}
            <motion.div variants={itemVariants} className="bg-gray-200 rounded-3xl p-8 shadow-sm border border-gray-300/50">
              <div className="text-center mb-8">
                <h2 className="text-2xl font-bold text-brand-dark mb-2">Cadastre-se</h2>
                <p className="text-sm text-gray-500">Receba novidades e ofertas exclusivas da Óticas Lumax</p>
              </div>

              <form className="space-y-4 max-w-md mx-auto" onSubmit={(e) => e.preventDefault()}>
                <div className="relative">
                  <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input 
                    type="text" 
                    placeholder="Seu Nome" 
                    className="w-full bg-white border border-gray-200 rounded-2xl py-4 pl-12 pr-4 text-sm focus:outline-none focus:ring-2 focus:ring-brand-yellow/50 transition-all"
                  />
                </div>
                <div className="relative">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input 
                    type="email" 
                    placeholder="Seu E-mail" 
                    className="w-full bg-white border border-gray-200 rounded-2xl py-4 pl-12 pr-4 text-sm focus:outline-none focus:ring-2 focus:ring-brand-yellow/50 transition-all"
                  />
                </div>
                <div className="relative">
                  <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input 
                    type="tel" 
                    placeholder="Seu Telefone" 
                    className="w-full bg-white border border-gray-200 rounded-2xl py-4 pl-12 pr-4 text-sm focus:outline-none focus:ring-2 focus:ring-brand-yellow/50 transition-all"
                  />
                </div>
                <motion.button 
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full bg-brand-dark text-white font-bold py-4 rounded-2xl shadow-lg hover:bg-black transition-all mt-2"
                >
                  Enviar Cadastro
                </motion.button>
              </form>
            </motion.div>
          </div>
        </section>

        {/* 7. CONTATO */}
        <section className="p-8 bg-brand-light text-center">
          <motion.div variants={itemVariants}>
            <h2 className="text-xl font-bold text-brand-dark mb-4">Pronto para enxergar melhor e com mais estilo?</h2>
            <p className="text-sm text-gray-600 mb-8">
              Fale agora com um especialista e encontre o óculos ideal para você.
            </p>
            
            <motion.a 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-3 bg-brand-yellow text-brand-dark py-5 px-8 rounded-2xl font-bold text-lg shadow-xl hover:bg-brand-yellow/90 transition-all"
            >
              <MessageCircle className="w-7 h-7" />
              Falar no WhatsApp
            </motion.a>
          </motion.div>
        </section>

        {/* FOOTER / SOCIAL */}
        <footer className="p-8 border-t border-gray-100 text-center">
          <div className="flex justify-center gap-6 mb-6">
            <motion.a whileHover={{ y: -3 }} href="#" className="text-gray-400 hover:text-brand-dark"><Instagram className="w-6 h-6" /></motion.a>
            <motion.a whileHover={{ y: -3 }} href={whatsappUrl} className="text-gray-400 hover:text-brand-dark"><Phone className="w-6 h-6" /></motion.a>
          </div>
          <p className="text-[10px] text-gray-400 uppercase tracking-widest">
            Óticas Lumax &copy; {new Date().getFullYear()} • Todos os direitos reservados
          </p>
        </footer>

        {/* FIXED WHATSAPP BUTTON (Optional but requested "fixed buttons") */}
        <motion.a 
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          href={whatsappUrl}
          target="_blank"
          className="fixed bottom-6 right-6 z-50 bg-[#25D366] text-white p-4 rounded-full shadow-2xl flex items-center justify-center"
        >
          <MessageCircle className="w-6 h-6" />
        </motion.a>

      </motion.main>
    </div>
  );
}
