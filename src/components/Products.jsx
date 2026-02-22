import React from 'react';
import { ShoppingBag, Printer, Package } from 'lucide-react';

const Products = () => {
  const products = [
    {
      title: "Retail Shopping Bags",
      price: "Start from ₹5/unit",
      description: "Premium handled bags with reinforced bottoms for clothing and retail stores.",
      icon: <ShoppingBag className="w-16 h-16 text-white" />
    },
    {
      title: "Grocery & Food Bags",
      price: "Start from ₹2/unit",
      description: "Food-safe, durable kraft paper bags perfect for fruits, vegetables, and grains.",
      icon: <Package className="w-16 h-16 text-white" />
    },
    {
      title: "Custom Branded Bags",
      price: "Custom Quote",
      description: "Your logo, your colors. Promote your brand sustainably with high-quality printing.",
      icon: <Printer className="w-16 h-16 text-white" />
    }
  ];

  return (
    <section id="products" className="section bg-[var(--color-bg-light)]">
      <div className="container">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12">
          <div className="max-w-2xl">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Our Product Range</h2>
            <p className="text-[var(--color-text-med)]">Durable, versatile, and eco-friendly solutions for every business need.</p>
          </div>
          <button className="btn btn-primary mt-4 md:mt-0">View Full Catalog</button>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {products.map((product, index) => (
            <div key={index} className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-300">
              {/* Image Placeholder */}
              <div className="h-64 bg-[var(--color-primary-light)] flex items-center justify-center relative overflow-hidden">
                <div className="absolute inset-0 bg-[var(--color-primary)] opacity-80 group-hover:opacity-90 transition-opacity"></div>
                <div className="relative z-10 transform group-hover:scale-110 transition-transform duration-500">
                  {product.icon}
                </div>
              </div>
              
              <div className="p-8">
                <h3 className="text-2xl font-bold mb-2">{product.title}</h3>
                <div className="text-[var(--color-accent-dark)] font-bold mb-4">{product.price}</div>
                <p className="text-[var(--color-text-med)] mb-6">
                  {product.description}
                </p>
                <button className="text-[var(--color-primary)] font-bold hover:text-[var(--color-accent)] transition-colors flex items-center gap-2">
                  Learn More <span className="text-xl">→</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Products;
