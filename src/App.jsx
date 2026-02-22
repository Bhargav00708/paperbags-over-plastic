import { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import WhyPaper from './components/WhyPaper';
import Products from './components/Products';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-grow">
        <Hero />
        <WhyPaper />
        <Products />
      </main>
      <Footer />
    </div>
  );
}

export default App;
