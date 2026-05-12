import './globals.css';

export const metadata = {
  title: 'Java to Next.js Migration',
  description: 'A premium web application migrated from Java console logic',
};

export default function RootLayout({ children }) {
  return (
    <html lang="id">
      <body>{children}</body>
    </html>
  );
}
