import './globals.css';
import NavBar from './NavBar';

export const metadata = {
  title: 'Rahul Site',
  description: 'Dark/Light Mode Navbar',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <NavBar />
        {children}
      </body>
    </html>
  );
}
