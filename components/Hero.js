export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
      <div className="absolute inset-0 hero-overlay" />
      <div className="absolute inset-0 bg-[url('/zehra.jpg')] bg-cover bg-center bg-no-repeat" />
      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 text-center text-white py-16">
        <p className="text-amber-300/90 uppercase tracking-[0.3em] text-sm font-medium mb-4 animate-fade-in">
          Kadın Kollarının Gururu
        </p>
        <h1 className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold mb-4 animate-fade-in delay-100">
          Zehra Çobanlı Öztürk
        </h1>
        <p className="text-lg sm:text-xl text-white/90 max-w-2xl mx-auto mb-8 animate-fade-in delay-200">
          Toplumun güçlenmesi için kadınların yanında, aile ve değerlerimizin temsilcisi.
        </p>
        <a
          href="#hakkimda"
          className="btn-gold inline-block animate-fade-in delay-300"
        >
          Hakkımda
        </a>
      </div>
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10">
        <a href="#hakkimda" className="block text-white/80 hover:text-white transition-colors" aria-label="Aşağı kaydır">
          <svg className="w-8 h-8 animate-bounce" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </a>
      </div>
    </section>
  );
}
