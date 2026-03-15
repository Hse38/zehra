export default function Footer() {
  return (
    <footer className="bg-navy-900 text-white py-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 text-center">
        <p className="font-display text-xl font-semibold mb-2">Zehra Çobanlı Öztürk</p>
        <p className="text-navy-300 text-sm mb-6">Kadın Kollarının Gururu</p>
        <div className="h-px w-16 bg-amber-500 mx-auto mb-6" />
        <p className="text-navy-400 text-sm">
          © {new Date().getFullYear()} Tüm hakları saklıdır.
        </p>
      </div>
    </footer>
  );
}
