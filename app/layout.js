import "./globals.css";

export const metadata = {
  title: "Zehra Çobanlı Öztürk | Kadın Kollarının Gururu",
  description: "Zehra Çobanlı Öztürk resmi web sitesi. Kadın kollarının gururu, toplum ve aile değerleri.",
  icons: { icon: "/favicon.svg" },
  openGraph: {
    title: "Zehra Çobanlı Öztürk | Kadın Kollarının Gururu",
    description: "Zehra Çobanlı Öztürk resmi web sitesi.",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="tr">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
