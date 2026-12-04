import "./globals.css";
import Navbar from "../components/Navbar";
import ScrollAnimations from "../components/ScrollAnimations";

export const metadata = {
  title: "EquiKai | Private Equine Care",
  description:
    "EquiKai is a private equine intelligence service designed around prevention and considered care.",
  icons: {
    icon: "/favicon.png",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Navbar />
        {children}
        <ScrollAnimations />
      </body>
    </html>
  );
}
