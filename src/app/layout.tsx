import type { Metadata } from 'next';
import '@fontsource/plus-jakarta-sans/400.css';
import '@fontsource/plus-jakarta-sans/500.css';
import '@fontsource/plus-jakarta-sans/600.css';
import '@fontsource/plus-jakarta-sans/700.css';
import '@fontsource/jetbrains-mono/400.css';
import '@fontsource/jetbrains-mono/500.css';
import '@fontsource/jetbrains-mono/600.css';
import '@fontsource/jetbrains-mono/700.css';
import '../index.css';

const SITE_URL = 'https://sai-portfolio-pied-theta.vercel.app';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: 'Sai Badgujar — AI & Data Science Engineer',
  description:
    'Portfolio of Sai Badgujar — AI & Data Science Engineer building practical, socially impactful AI systems from autonomous precision-agriculture robotics to real-time analytics and workflow automation.',
  keywords: [
    'Sai Badgujar',
    'AI Engineer',
    'Data Science Engineer',
    'Machine Learning',
    'Computer Vision',
    'YOLOv8',
    'Power BI',
    'Python',
    'Precision Agriculture Robotics',
    'Portfolio',
  ],
  authors: [{ name: 'Sai Badgujar', url: SITE_URL }],
  creator: 'Sai Badgujar',
  alternates: {
    canonical: '/',
  },
  verification: {
    google: 'IT1PC9mmQTgVne7D2UveXG54bapiopKOTq-Ancyd_WM',
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    type: 'website',
    url: SITE_URL,
    siteName: 'Sai Badgujar Portfolio',
    title: 'Sai Badgujar — AI & Data Science Engineer',
    description:
      'Building practical, socially impactful AI systems—from autonomous precision-agriculture robotics to real-time analytics and workflow automation.',
    images: [
      {
        url: '/Photo1.jpeg',
        alt: 'Sai Badgujar — AI & Data Science Engineer',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Sai Badgujar — AI & Data Science Engineer',
    description:
      'AI & Data Science Engineer specializing in Computer Vision, Deep Learning, Data Analytics, and Automation.',
    images: ['/Photo1.jpeg'],
  },
};

const themeInitScript = `(function(){try{var s=localStorage.getItem('sai-portfolio-theme');var t=(s==='light'||s==='dark')?s:'dark';var r=document.documentElement;r.classList.remove('light','dark');r.classList.add(t);r.setAttribute('data-theme',t);}catch(e){}})();`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <head>
        <meta name="theme-color" content="#07090E" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@500;600;700&display=swap"
          rel="stylesheet"
        />
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="antialiased selection:bg-emerald-500/30 selection:text-emerald-200">
        {children}
      </body>
    </html>
  );
}
