import type { Metadata } from 'next';
import { GeistSans } from 'geist/font/sans';
import { GeistMono } from 'geist/font/mono';
import './globals.css';
import './console.css';
import './experiences.css';
import './capabilities.css';
import Site from './site';
import { origin } from './metadata';

export const metadata: Metadata = {
  metadataBase: new URL(origin),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${GeistSans.variable} ${GeistMono.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `try{document.documentElement.dataset.theme=localStorage.getItem('sentrune-theme')==='dark'?'dark':'light'}catch{}`,
          }}
        />
      </head>
      <body>
        <Site>{children}</Site>
      </body>
    </html>
  );
}
