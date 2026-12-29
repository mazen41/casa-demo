import "./globals.css";
export const metadata = {
  title: "CASA DE' ETHYL — عمارة تُلبَس | Wearable Architecture (Demo)",
  description: "Demo store concept for CASA DE' ETHYL: handmade pure-silver jewellery reinterpreting Egyptian, Islamic, Nubian and Art Deco architecture. Prices shown are estimated demo prices.",
};
export default function RootLayout({ children }) {
  return (
    <html lang="ar" dir="rtl">
      <body>{children}</body>
    </html>
  );
}
