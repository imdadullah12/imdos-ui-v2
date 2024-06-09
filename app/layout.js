import './globals.css';
import './imdos.css';
import { Mulish } from 'next/font/google';
import { ImdosProvider } from '@/providers/ImdosProvider';

const font = Mulish({
  weight: ['300', '600'],
  style: ['normal'],
  subsets: ['latin'],
});

export const metadata = {
  title: process.env.NEXT_PUBLIC_APP_NAME + ' | Dashboard',
  description: 'Developed by Pen Programmer',
  icons: [
    {
      rel: 'icon',
      type: 'image/png',
      sizes: '32x32',
      url: '/favicon/favicon-32x32.png',
    },
    {
      rel: 'icon',
      type: 'image/png',
      sizes: '16x16',
      url: '/favicon/favicon-16x16.png',
    },
    {
      rel: 'apple-touch-icon',
      sizes: '180x180',
      url: '/favicon/apple-touch-icon.png',
    },
  ],
};

export default function RootLayout({ children }) {
  return (
    <html lang='en'>
      <body className={font.className}>
        <ImdosProvider>{children}</ImdosProvider>
      </body>
    </html>
  );
}
