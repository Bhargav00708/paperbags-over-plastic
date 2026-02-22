import React from 'react';
import { ArrowRight } from 'lucide-react';

const Hero = () => {
  return (
    <section id="home" className="relative bg-[var(--color-primary-dark)] text-white overflow-hidden">
      {/* Background Overlay or Image Placeholder */}
      <div className="absolute inset-0 bg-gradient-to-r from-[var(--color-primary-dark)] to-transparent z-10"></div>
      
      {/* Abstract Background Shapes */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-[var(--color-primary)] opacity-20 transform skew-x-12 translate-x-20"></div>
      
      <div className="container mx-auto px-4 py-24 md:py-32 relative z-20 flex flex-col md:flex-row items-center gap-12">
        <div className="md:w-1/2 space-y-6">
          <div className="inline-block px-3 py-1 bg-[var(--color-accent)] text-[var(--color-primary-dark)] font-bold text-sm rounded-full mb-2">
            100% Biodegradable
          </div>
          <h1 className="text-4xl md:text-6xl font-bold leading-tight">
            Switch to Nature's Packaging.
          </h1>
          <p className="text-lg md:text-xl text-[var(--color-text-light)] opacity-90 max-w-lg">
            Sustainable, durable, and eco-friendly paper bags designed to replace single-use plastics. Join the revolution for a cleaner planet.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 pt-4">
            <a href="#products" className="btn btn-secondary text-lg">
              Explore Products <ArrowRight size={20} />
            </a>
            <a href="#contact" className="btn bg-white/10 text-white hover:bg-white/20 border border-white/20 backdrop-blur-sm text-lg">
              Contact Us
            </a>
          </div>
        </div>
        
        {/* Visual/Image Area (Using CSS Shapes/Illustration for now) */}
        <div className="md:w-1/2 relative">
          <div className="relative z-10 rounded-2xl overflow-hidden shadow-2xl border-4 border-white/20">
             {/* Placeholder for Hero Image */}
             <div className="bg-[var(--color-bg-light)] aspect-video flex items-center justify-center text-[var(--color-primary)]">
                <div className="text-center p-8">
                  <div className="text-6xl mb-4">🛍️</div>
                  <p className="font-heading font-bold text-2xl">Premium Paper Bags</p>
                </div>
             </div>
          </div>
          {/* Decorative Elements */}
          <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-[var(--color-accent)] rounded-full mix-blend-multiply filter blur-xl opacity-70"></div>
          <div className="absolute -top-10 -right-10 w-40 h-40 bg-[var(--color-primary-light)] rounded-full mix-blend-screen filter blur-xl opacity-70"></div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
