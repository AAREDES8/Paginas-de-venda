'use client';

import { motion, Variants } from 'motion/react';
import { Check, ArrowRight, ShieldCheck, Zap, Sparkles, Droplets, UserCheck, Timer, XCircle } from 'lucide-react';
import Image from 'next/image';

export default function LandingPage() {
  const staggerContainer: Variants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const fadeInUp: Variants = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { duration: 0.6 } },
  };

  return (
    <div className="min-h-screen">
      {/* Navigation */}
      <nav id="navbar" className="fixed top-0 w-full z-50 bg-[#fcfaf7]/80 backdrop-blur-md border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="text-2xl font-serif font-bold tracking-tight text-slate-800">
            Lumina<span className="text-emerald-700">.</span>
          </div>
          <button 
            id="nav-cta-top"
            className="hidden md:block px-6 py-2.5 bg-slate-900 text-white rounded-full text-sm font-medium hover:bg-slate-800 transition-colors"
          >
            Começar Transformação
          </button>
        </div>
      </nav>

      {/* Hero Section - The Story */}
      <section id="hero" className="relative pt-32 pb-20 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div 
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              variants={staggerContainer}
              className="space-y-8"
            >
              <motion.div variants={fadeInUp} className="inline-flex items-center gap-2 px-3 py-1 bg-emerald-50 text-emerald-700 text-xs font-bold tracking-widest uppercase rounded-full">
                <Sparkles className="w-3 h-3" /> Cuidado Profundo
              </motion.div>
              <motion.h1 
                variants={fadeInUp}
                className="text-5xl lg:text-7xl font-serif leading-[1.1] text-slate-900"
              >
                Quando foi que você parou de se sentir bem <span className="italic">consigo mesma?</span>
              </motion.h1>
              <motion.p variants={fadeInUp} className="text-xl text-slate-600 font-light leading-relaxed max-w-xl">
                Você acorda, encara o espelho e percebe algo que ninguém mais vê… marcas do tempo, cansaço acumulado. Mas e se o reflexo pudesse mudar?
              </motion.p>
              <motion.div variants={fadeInUp} className="flex flex-col sm:flex-row gap-4 pt-4">
                <button id="hero-cta" className="px-8 py-4 bg-emerald-800 text-white rounded-full font-medium flex items-center justify-center gap-2 hover:bg-emerald-900 transition-all shadow-lg shadow-emerald-900/10 scale-105 active:scale-100">
                  Quero me redescobrir <ArrowRight className="w-4 h-4" />
                </button>
              </motion.div>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, ease: "easeOut" }}
              id="hero-image-container"
              className="relative aspect-square lg:aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl"
            >
              <Image 
                src="https://images.unsplash.com/photo-1590432800547-292042345e65?q=80&w=1000&auto=format&fit=crop" 
                alt="Mulher contemplando sua beleza natural"
                fill
                className="object-cover"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/40 to-transparent" />
              <div className="absolute bottom-8 left-8 right-8 p-6 bg-white/10 backdrop-blur-md rounded-2xl border border-white/20 text-white">
                <p className="text-sm italic font-light">&quot;Não é sobre parecer mais jovem. É sobre voltar a se reconhecer.&quot;</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Secret - Value Prop */}
      <section id="secret" className="py-24 bg-slate-900 text-white overflow-hidden relative">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-6"
          >
            <h2 className="text-emerald-400 font-bold tracking-widest uppercase text-sm">🌿 Descubra o segredo</h2>
            <h3 className="text-4xl lg:text-5xl font-serif">Pele que transmite confiança</h3>
            <p className="text-xl text-slate-400 font-light leading-relaxed">
              Você não precisa de dezenas de produtos ou rotinas complicadas. O que você precisa é de um sistema que funcione.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8 mt-16">
            {[
              { icon: Zap, label: "Simplicidade", text: "Sem dezenas de passos repetitivos." },
              { icon: Droplets, label: "Eficácia", text: "Tratamento em 3 níveis profundos." },
              { icon: ShieldCheck, label: "Segurança", text: "Ingredientes pensados na sua saúde." }
            ].map((item, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                className="p-8 rounded-3xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors"
              >
                <item.icon className="w-10 h-10 text-emerald-400 mx-auto mb-6" />
                <h4 className="text-lg font-bold mb-2">{item.label}</h4>
                <p className="text-slate-500 text-sm">{item.text}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 3 levels Treatment */}
      <section id="treatment" className="py-24 bg-[#fcfaf7]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-20 items-center">
             <div className="relative">
                <div className="absolute -top-10 -left-10 w-40 h-40 bg-emerald-100 rounded-full blur-3xl opacity-50" />
                <motion.div 
                   initial={{ opacity: 0, x: -50 }}
                   whileInView={{ opacity: 1, x: 0 }}
                   className="relative bg-white p-2 rounded-[2rem] shadow-xl overflow-hidden"
                >
                   <Image 
                     src="https://images.unsplash.com/photo-1556229010-6c3f2c9ca5f8?q=80&w=1000&auto=format&fit=crop"
                     alt="Textura do produto Lumina"
                     width={800}
                     height={1000}
                     className="rounded-[1.8rem] object-cover"
                   />
                </motion.div>
             </div>

             <div className="space-y-10">
                <div className="space-y-4">
                  <h2 className="text-4xl font-serif text-slate-900 leading-tight">✨ O que nos torna diferente?</h2>
                  <p className="text-slate-600 text-lg font-light leading-relaxed">
                    Enquanto a maioria dos cosméticos atua apenas na superfície, Lumina trabalha em 3 níveis estratégicos:
                  </p>
                </div>

                <div className="space-y-8">
                  {[
                    { title: "Hidratação Profunda", description: "Devolve o viço natural retendo água nas camadas internas.", icon: Droplets },
                    { title: "Renovação Celular", description: "Estimula a regeneração da derme para uma pele sempre fresca.", icon: Sparkles },
                    { title: "Redução de Sinais", description: "Suaviza visivelmente as linhas e marcas de cansaço acumulado.", icon: Zap }
                  ].map((level, idx) => (
                    <motion.div 
                      key={idx}
                      initial={{ opacity: 0, y: 10 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      transition={{ delay: idx * 0.1 }}
                      className="flex gap-6 group"
                    >
                      <div className="flex-shrink-0 w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-700 flex items-center justify-center group-hover:bg-emerald-700 group-hover:text-white transition-all">
                        <level.icon className="w-6 h-6" />
                      </div>
                      <div>
                        <h4 className="text-lg font-bold text-slate-800 mb-1">✔ {level.title}</h4>
                        <p className="text-slate-500 font-light">{level.description}</p>
                      </div>
                    </motion.div>
                  ))}
                </div>
             </div>
          </div>
        </div>
      </section>

      {/* Perception Section */}
      <section id="perception" className="py-24 bg-white border-y border-slate-100">
        <div className="max-w-4xl mx-auto px-6 text-center space-y-12">
          <h2 className="text-3xl lg:text-4xl font-serif text-slate-900">💬 O que você começa a perceber...</h2>
          
          <div className="grid md:grid-cols-2 gap-8 text-left">
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              className="p-8 bg-slate-50 rounded-3xl border border-slate-100"
            >
              <p className="text-slate-600 leading-relaxed italic">
                &quot;No começo, é sutil... você passa o produto e sente a pele mais macia. Depois de alguns dias, percebe um brilho diferente.&quot;
              </p>
            </motion.div>
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              className="p-8 bg-emerald-50 rounded-3xl border border-emerald-100"
            >
              <p className="text-emerald-900 leading-relaxed font-medium">
                &quot;As pessoas não sabem exatamente o que mudou, mas começam a comentar: &apos;Você está diferente... fez algo no cabelo?&apos; — E você sabe que não foi o cabelo.&quot;
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Target Audiences */}
      <section id="for-who" className="py-24 bg-[#fcfaf7]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-12">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              className="p-12 rounded-[2.5rem] bg-white shadow-xl space-y-8"
            >
              <h3 className="text-2xl font-serif text-emerald-800 flex items-center gap-3">
                <UserCheck className="w-6 h-6" /> Para quem é?
              </h3>
              <ul className="space-y-4">
                {[
                  "Sente a pele cansada e sem vida",
                  "Quer reduzir sinais sem procedimentos invasivos",
                  "Busca praticidade com resultado visível",
                  "Quer voltar a se sentir bem ao se olhar no espelho"
                ].map((item, idx) => (
                  <li key={idx} className="flex items-start gap-4 text-slate-600 font-light">
                    <Check className="w-5 h-5 text-emerald-600 mt-1 flex-shrink-0" /> {item}
                  </li>
                ))}
              </ul>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="p-12 rounded-[3.5rem] bg-slate-900 text-white space-y-8"
            >
              <h3 className="text-2xl font-serif text-rose-400 flex items-center gap-3">
                <XCircle className="w-6 h-6" /> Para quem NÃO é
              </h3>
              <p className="text-slate-400 font-light leading-relaxed">
                Se você espera um milagre em 24 horas, esse não é o produto certo.
                Buscamos transformação real, consistente e progressiva.
              </p>
              <div className="flex items-center gap-4 p-4 bg-white/5 rounded-2xl border border-white/10 text-rose-300 text-sm italic">
                <Timer className="w-5 h-5" /> Fórmulas reais exigem tempo e cuidado.
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Formula Detail */}
      <section id="formula" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
           <div className="text-center mb-16 space-y-4">
             <h2 className="text-4xl font-serif text-slate-900">🔬 Fórmula Pensada para Resultados Reais</h2>
             <p className="text-slate-500 max-w-2xl mx-auto font-light">Nada aqui está por acaso. Cada elemento tem uma função estratégica no cuidado do seu rosto.</p>
           </div>

           <div className="grid md:grid-cols-3 gap-8">
              {[
                { title: "Ativos Hidratantes", desc: "Retêm água e mantêm a barreira cutânea íntegra." },
                { title: "Antioxidantes", desc: "Combatem o envelhecimento precoce causado por radicais livres." },
                { title: "Nutrientes Vitais", desc: "Fortalecem a estrutura natural de sustentação da pele." }
              ].map((item, idx) => (
                <div key={idx} className="group p-8 rounded-3xl border border-slate-100 hover:border-emerald-200 hover:bg-emerald-50/30 transition-all text-center space-y-4">
                  <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center mx-auto group-hover:scale-110 transition-transform">
                    <Sparkles className="w-8 h-8 text-emerald-700" />
                  </div>
                  <h4 className="text-xl font-bold text-slate-800">{item.title}</h4>
                  <p className="text-slate-500 font-light text-sm leading-relaxed">{item.desc}</p>
                </div>
              ))}
           </div>
        </div>
      </section>

      {/* Guarantee and Final CTA */}
      <section id="guarantee" className="py-24 bg-[#fcfaf7] overflow-hidden relative">
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="max-w-4xl mx-auto p-12 bg-white rounded-[3rem] shadow-2xl border border-emerald-100 text-center space-y-10">
            <div className="w-24 h-24 bg-emerald-800 text-white rounded-full flex items-center justify-center mx-auto ring-8 ring-emerald-50">
              <ShieldCheck className="w-12 h-12" />
            </div>
            
            <div className="space-y-4">
              <h2 className="text-4xl font-serif text-slate-900">🎯 Garantia Sem Risco</h2>
              <p className="text-slate-600 text-xl font-light leading-relaxed">
                Você pode testar sem medo. Se não perceber melhora na textura e aparência, você simplesmente não fica com o produto. Sem burocracia.
              </p>
            </div>

            <div className="pt-8 border-t border-slate-100 space-y-6">
               <div className="flex flex-col items-center gap-2">
                 <span className="text-rose-600 font-bold tracking-tighter text-sm uppercase">🔥 Oferta por tempo limitado</span>
                 <p className="text-slate-400 text-sm">Disponível apenas para os próximos 50 kits.</p>
               </div>
               
               <button id="final-cta" className="w-full sm:w-auto px-12 py-5 bg-emerald-800 text-white rounded-full text-lg font-medium hover:bg-emerald-900 transition-all shadow-xl shadow-emerald-900/20 active:scale-95">
                 Começar minha transformação agora
               </button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 bg-slate-900 text-slate-500 text-sm border-t border-white/5">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="font-serif text-xl text-white">Lumina<span className="text-emerald-400">.</span></div>
          <div className="flex gap-8">
            <a href="#" className="hover:text-white transition-colors">Termos de Uso</a>
            <a href="#" className="hover:text-white transition-colors">Privacidade</a>
            <a href="#" className="hover:text-white transition-colors">Dúvidas Frequentes</a>
          </div>
          <p>© 2026 Lumina Skincare. Todos os direitos reservados.</p>
        </div>
      </footer>
    </div>
  );
}
