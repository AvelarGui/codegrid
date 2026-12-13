import "./globals.css";
import NavBar from "@/components/NavBar";
import { TransitionProvider } from "@/components/TransitionProvider";

export const metadata = {
  title: "Next Framer Page Transitions",
  description: "Transição de página com Next.js App Router + Framer Motion",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <TransitionProvider>
          <NavBar />
          {children}
        </TransitionProvider>
      </body>
    </html>
  );
}
