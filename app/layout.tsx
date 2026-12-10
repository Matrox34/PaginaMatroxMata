import './globals.css';
import type { Metadata } from 'next';
import { ThemeProvider } from 'next-themes';
import { Inter, Orbitron } from 'next/font/google';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });
const orbitron = Orbitron({ subsets: ['latin'], variable: '--font-orbitron' });

export const metadata: Metadata = {
  title: 'MatroxMata — Ingeniería en Sistemas, Web, Redes y Marketing',
  description:
    'MatroxMata: desarrollo web, servicios de red, cámaras de seguridad, infraestructura TI, imagen digital y marketing en redes sociales.',
  openGraph: {
    title: 'MatroxMata',
    description:
      'Ingeniería en sistemas: páginas web, redes, cámaras, infraestructura TI y marketing digital.',
    images: [{ url: '/og.png' }],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es" suppressHydrationWarning>
      <body className={`${inter.variable} ${orbitron.variable}`}>
        {/* next-themes administra la clase .dark; el tema claro usa :root. */}
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem={false}
          disableTransitionOnChange
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
