export const metadata = {
  title: 'Calculateur de Projet de Construction',
  description: 'Estimez les professionnels et matériaux nécessaires pour votre projet de construction',
}

export default function RootLayout({ children }) {
  return (
    <html lang="fr">
      <body style={{ margin: 0, fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif' }}>
        {children}
      </body>
    </html>
  )
}
