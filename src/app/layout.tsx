import '../styles/style.css';
import '../styles/responsive.css';

import ClientWrapper from '../../components/ClientWrapper';

export const metadata = {
  title: 'Senior Full-Stack Engineer & Web Developer – Carina Rivera',
  description: 'Portfolio site of Carina Rivera showcasing projects and skills.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" href="/assets/images/favicon.png" />
      </head>
      <body>
        <ClientWrapper>{children}</ClientWrapper>
      </body>
    </html>
  );
}