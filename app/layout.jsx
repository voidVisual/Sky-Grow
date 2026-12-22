import './globals.css';

export const metadata = {
  title: 'Sky Grow Enterprises — Architectural Façade & Construction',
  description: 'Sky Grow Enterprises delivers architectural façade systems and specialist construction execution across India. Established in 2002 in Pune, Maharashtra.',
  applicationName: 'Sky Grow Enterprises',
  icons: {
    icon: '/ce2d7484-d3b3-4582-9941-041b13dc23f5.png',
    shortcut: '/ce2d7484-d3b3-4582-9941-041b13dc23f5.png',
    apple: '/ce2d7484-d3b3-4582-9941-041b13dc23f5.png',
  },
  openGraph: {
    title: 'Sky Grow Enterprises — Architectural Façade & Construction',
    description: 'Specialist façade and construction execution, shaped by precision and made to last.',
    type: 'website',
    locale: 'en_IN',
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Playfair+Display:wght@400;500;600&display=swap" rel="stylesheet" />
      </head>
      <body>{children}</body>
    </html>
  );
}
