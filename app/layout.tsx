import type { Metadata } from 'next';
import { Roboto, Roboto_Mono, Poppins } from 'next/font/google';
import './globals.css';
import './globals.scss';
import ThemeProvider from '@/components/theme-comp/theme-provider';
import MainHeader from '@/components/MainHeader/main-header';

const poppinsSans = Poppins({
  variable: '--font-poppins-sans',
  weight: ['400', '500', '600', '700'],
  subsets: ['latin'],
});

const robotoSans = Roboto({
  variable: '--font-roboto-sans',
  subsets: ['latin'],
});

const robotoMono = Roboto_Mono({
  variable: '--font-roboto-mono',
  subsets: ['latin'],
});

export const metadata: Metadata = {
  title: 'Rannie Raymundo - FullStack Developer | Web Developer',
  description: 'My Online Resume Website Portfolio',
};

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html
      lang="en"
      className={`${poppinsSans.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="flex min-h-full flex-col font-sans">
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          storageKey="app-theme"
          disableTransitionOnChange
        >
          <MainHeader />
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
