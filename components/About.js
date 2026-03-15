import Image from "next/image";

export default function About() {
  return (
    <section id="hakkimda" className="py-20 md:py-28 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid md:grid-cols-2 gap-12 md:gap-16 items-center">
          <div className="relative order-2 md:order-1">
            <div className="aspect-[3/4] max-w-md mx-auto relative rounded-sm overflow-hidden img-frame">
              <Image
                src="/zehra.jpg"
                alt="Zehra Çobanlı Öztürk"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 50vw"
                priority
              />
            </div>
          </div>
          <div className="order-1 md:order-2">
            <p className="text-amber-700 font-medium uppercase tracking-widest text-sm mb-2">Hakkımda</p>
            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-navy-900 mb-6">
              Kadın Kollarının Gururu
            </h2>
            <div className="gold-line mb-8" />
            <p className="text-navy-700 text-lg leading-relaxed mb-4">
              Zehra Çobanlı Öztürk olarak, toplumumuzda kadınların güçlenmesi ve aile değerlerimizin korunması için çalışıyorum.
            </p>
            <p className="text-navy-600 leading-relaxed mb-6">
              Kadın kolları çalışmalarında deneyim ve özveriyle, her kesimden kadının sesi olmaya, eğitim ve dayanışmayı yaygınlaştırmaya özen gösteriyorum.
            </p>
            <p className="text-navy-600 leading-relaxed">
              İnancımız ve geleneklerimizle harmanlanmış bir vizyonla, güçlü yarınlar için bugün adım atıyoruz.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
