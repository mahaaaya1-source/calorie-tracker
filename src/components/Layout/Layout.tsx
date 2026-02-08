import React from 'react';
import Navbar from '../Navbar/Navbar';

const Layout: React.FC<React.PropsWithChildren> = ({ children }) => {
  return (
    <>
      <header>
        <Navbar />
      </header>
      <main className="container my-3">{children}</main>
    </>
  );
};

export default Layout;
