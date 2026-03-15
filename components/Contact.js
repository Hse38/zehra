export default function Contact() {
  return (
    <section id="iletisim" className="py-20 md:py-28 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 text-center">
        <p className="text-amber-700 font-medium uppercase tracking-widest text-sm mb-2">İletişim</p>
        <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-navy-900 mb-6">
          Birlikte İlerleyelim
        </h2>
        <div className="gold-line mb-10 mx-auto" />
        <p className="text-navy-600 text-lg max-w-xl mx-auto mb-10">
          Kadın kolları ve toplum çalışmaları hakkında görüş ve önerileriniz için benimle iletişime geçebilirsiniz.
        </p>
        <a
          href="mailto:iletisim@zehraozturk.com"
          className="btn-gold inline-block"
        >
          İletişime Geç
        </a>
      </div>
    </section>
  );
}
