import type { Metadata } from 'next';
import './globals.css';
export const metadata: Metadata = { title: '28 Nëntori · TESTET', description: 'Shkolla 28 Nëntori Kuçovë — test scheduling platform' };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="sq"><body>{children}</body></html>; }
