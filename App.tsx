
import React, { useState } from 'react';
import ThreeBackground from './components/ThreeBackground';
import ServiceCard from './components/ServiceCard';
import BookingForm from './components/BookingForm';
import CustomCursor from './components/CustomCursor';
import AIChatAgent from './components/AIChatAgent';

const App: React.FC = () => {
  const [isSuccess, setIsSuccess] = useState(false);

  const handleBookingSuccess = () => {
    setIsSuccess(true);
  };

  const services = [
    { title: "ODONTOLOGÍA GENERAL", description: "Cuidado integral y preventivo para mantener su salud bucal en niveles óptimos de excelencia." },
    { title: "LIMPIEZA DENTAL", description: "Profilaxis avanzada para una higiene profunda, eliminando impurezas con tecnología de punta." },
    { title: "BLANQUEAMIENTO", description: "Tratamientos de aclaramiento dental de alta gama para una sonrisa radiante y natural." },
    { title: "ORTODONCIA", description: "Sistemas de alineación dental invisible y convencional para una estética funcional perfecta." },
    { title: "IMPLANTES", description: "Restauración dental definitiva con materiales biocompatibles de grado médico." },
    { title: "OBTURACIONES", description: "Restauraciones estéticas de alta precisión que devuelven la forma y función original." }
  ];

  return (
    <div className="relative min-h-screen w-full bg-[#fafaf9]">
      <CustomCursor />
      <AIChatAgent />
      
      <ThreeBackground />

      {/* Mobile Sticky CTA */}
      <div className="fixed bottom-6 right-6 z-[100] md:hidden">
        <a 
          href="tel:+573137954638" 
          className="w-14 h-14 bg-[#2ac2eb] text-white rounded-full flex items-center justify-center shadow-2xl border border-white/30 active:scale-95 transition-transform"
        >
          <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M6.62 10.79a15.15 15.15 0 006.59 6.59l2.2-2.2a1 1 0 011.11-.27 11.72 11.72 0 003.7.59 1 1 0 011 1V20a1 1 0 01-1 1A15 15 0 013 6a1 1 0 011-1h3.41a1 1 0 011 1 11.72 11.72 0 00.59 3.7 1 1 0 01-.27 1.11l-2.11 2.09z"/></svg>
        </a>
      </div>

      <main className="relative z-10">
        
        {/* Hero Section - Font size adjusted for mobile accessibility */}
        <section className="min-h-screen flex flex-col justify-center items-center text-center px-6 content-section">
          <div className="animate-fade-in-down w-full max-w-full overflow-hidden">
            <h1 className="text-[15vw] sm:text-[14vw] md:text-[10vw] font-[900] text-[#2ac2eb] leading-[0.9] uppercase tracking-tighter break-words">
              DENTAL
            </h1>
            <h1 className="text-[15vw] sm:text-[14vw] md:text-[10vw] font-[900] text-outline leading-[0.9] uppercase tracking-tighter break-words">
              SOLUTIONS
            </h1>
          </div>
          <p className="mt-8 text-[#2ac2eb]/80 tracking-[0.25em] font-semibold text-[11px] sm:text-xs md:text-sm uppercase max-w-xs md:max-w-none">
            Cartagena • Tecnología • Estética Dental
          </p>
          <div className="mt-12 flex flex-col items-center gap-6">
             <a href="tel:+573137954638" className="group flex items-center gap-4 text-[#2ac2eb] font-bold tracking-widest text-xl transition-all hover:scale-105 active:scale-95">
               <span className="w-8 h-[2px] bg-[#a3b18a] rounded-full"></span>
               (57) 313 7954638
             </a>
             <div className="w-[1px] h-12 md:h-16 bg-[#2ac2eb] opacity-30"></div>
          </div>
        </section>

        {/* Treatments Section */}
        <section className="w-full max-w-7xl mx-auto px-6 py-20 md:py-32 content-section">
          <div className="text-center mb-16 md:mb-24">
            <h2 className="text-[11px] font-bold tracking-[0.6em] text-[#a3b18a] uppercase mb-4">CATÁLOGO</h2>
            <h3 className="text-4xl sm:text-5xl md:text-8xl font-black text-[#2ac2eb] uppercase tracking-tighter leading-none">TRATAMIENTOS</h3>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-12">
            {services.map((service, index) => (
              <ServiceCard 
                key={index}
                title={service.title} 
                description={service.description}
              />
            ))}
          </div>
        </section>

        {/* Conversion Section - Background adjusted for softness */}
        <section id="booking" className="w-full max-w-2xl mx-auto px-6 py-20 md:py-32 content-section">
          {!isSuccess ? (
            <div className="bg-white/90 p-10 md:p-16 shadow-xl border border-[#2ac2eb]/10 rounded-2xl">
              <h2 className="text-2xl md:text-3xl font-light text-[#2ac2eb] mb-12 tracking-wider">CONSULTA PRIVADA</h2>
              <BookingForm onSuccess={handleBookingSuccess} />
            </div>
          ) : (
            <div className="text-center py-24 bg-white/90 p-12 border border-[#2ac2eb] rounded-2xl animate-fade-in">
              <div className="inline-block p-6 rounded-full bg-[#2ac2eb]/10 mb-8">
                <svg className="w-12 h-12 text-[#2ac2eb]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
              </div>
              <h2 className="text-4xl font-bold text-[#2ac2eb] tracking-widest mb-4 uppercase">LISTO</h2>
              <p className="text-[#1e293b]/70 text-lg font-light">Iniciamos su transformación.</p>
            </div>
          )}
        </section>

        {/* Info Bar - High Contrast White text */}
        <section className="w-full bg-[#2ac2eb] py-24 px-8 text-white text-center">
            <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-20 md:gap-12">
                <div>
                    <h4 className="text-xs tracking-[0.5em] uppercase mb-5 font-black">UBICACIÓN</h4>
                    <p className="font-medium text-lg leading-relaxed">C.C. Ronda Real<br/>Piso 2. Local 205</p>
                </div>
                <div>
                    <h4 className="text-xs tracking-[0.5em] uppercase mb-5 font-black">CANAL DIRECTO</h4>
                    <a href="tel:+573137954638" className="text-4xl font-black tracking-tighter text-white hover:opacity-80 transition-opacity">313 7954638</a>
                </div>
                <div>
                    <h4 className="text-xs tracking-[0.5em] uppercase mb-5 font-black">DISPONIBILIDAD</h4>
                    <p className="font-medium text-lg leading-relaxed">Lunes — Sábado<br/>Sólo Cita Previa</p>
                </div>
            </div>
        </section>

        <footer className="w-full py-12 text-center bg-[#fafaf9] border-t border-black/5">
          <p className="text-[11px] text-[#2ac2eb] tracking-[0.6em] uppercase font-bold opacity-60">
            DENTAL SOLUTIONS CARTAGENA
          </p>
        </footer>
      </main>
    </div>
  );
};

export default App;
