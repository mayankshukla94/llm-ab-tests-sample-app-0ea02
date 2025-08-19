// app/layout.jsx
import '../styles/globals.css';
import Header from './../components/header';
import Footer from './../components/footer';
import Providers from './providers'; // client wrapper

export const metadata = {
  title: 'My App',
  description: 'Example',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" href="/favicon.svg" sizes="any" />
      </head>
      <body className="antialiased text-white bg-blue-900">
        <Providers>
          <div className="flex flex-col min-h-screen px-6 bg-noise sm:px-12">
            <div className="flex flex-col w-full max-w-5xl mx-auto grow">
              <Header />
              <main className="grow">{children}</main>
              <Footer />
            </div>
          </div>
        </Providers>
      </body>
    </html>
  );
}
