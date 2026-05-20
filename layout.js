export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body style={{
        margin: 0,
        background: '#000',
        display: 'flex',
        justifyContent: 'center'
      }}>
        {children}
      </body>
    </html>
  );
}
