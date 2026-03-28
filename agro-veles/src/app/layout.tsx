import type { Metadata } from 'next';
import './globals.css';
import { ThemeController } from '@/components/shared';

export const metadata: Metadata = {
  title: 'AGRO VELES | B2B агротрейдинг и агентские услуги',
  description:
    'B2B-площадка AGRO VELES для публикации предложений, спроса, партнерских запросов и агентского сопровождения сделок на агрорынке.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru" suppressHydrationWarning>
      <body className="min-h-screen bg-background text-foreground antialiased">
        <ThemeController />
        {children}
      </body>
    </html>
  );
}
