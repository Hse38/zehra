const values = [
  {
    title: "Dayanışma",
    description: "Kadınlar arasında güçlü bir dayanışma ağı ve karşılıklı destek.",
  },
  {
    title: "Eğitim",
    description: "Her yaştan kadının eğitim ve gelişimine katkı sağlamak.",
  },
  {
    title: "Aile Değerleri",
    description: "Aile ve toplum değerlerimizi koruyup geleceğe taşımak.",
  },
];

export default function Values() {
  return (
    <section id="degerler" className="py-20 md:py-28 bg-cream">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <p className="text-amber-700 font-medium uppercase tracking-widest text-sm mb-2 text-center">Değerlerimiz</p>
        <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-navy-900 text-center mb-4">
          Önceliklerimiz
        </h2>
        <div className="gold-line mb-16" />
        <div className="grid sm:grid-cols-3 gap-8 md:gap-12">
          {values.map((item, i) => (
            <div
              key={item.title}
              className="bg-white p-8 rounded-sm shadow-md border border-amber-900/5 text-center hover:shadow-lg transition-shadow"
            >
              <span className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-amber-100 text-amber-700 font-display text-xl font-bold mb-4">
                {i + 1}
              </span>
              <h3 className="font-display text-xl font-semibold text-navy-900 mb-3">{item.title}</h3>
              <p className="text-navy-600 leading-relaxed">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
