import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Meseriasi.ro - Găsește electrician, instalator rapid',
  description: 'Marketplace pentru meseriași în România. Cerere mare, ofertă mică. Rezolvăm problema.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ro">
      <body style={{ fontFamily: 'system-ui, sans-serif', margin: 0, padding: 0, background: '#f8f9fa' }}>
        <header style={{ background: '#1a1a1a', color: 'white', padding: '1rem 2rem' }}>
          <h1 style={{ margin: 0 }}>Meseriasi.ro</h1>
          <p style={{ margin: '0.5rem 0 0' }}>Meseriași verificați. Rapid. Local.</p>
        </header>
        <main style={{ padding: '2rem', maxWidth: '1200px', margin: '0 auto' }}>
          {children}
        </main>
        <footer style={{ textAlign: 'center', padding: '2rem', background: '#e9ecef', marginTop: '2rem' }}>
          <p>© 2026 Meseriasi.ro - Rezolvăm deficitul de meseriași în România</p>
        </footer>
      </body>
    </html>
  );
}
