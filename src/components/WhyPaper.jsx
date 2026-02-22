import React from 'react';
import { Leaf, Recycle, Clock, Ban } from 'lucide-react';

const WhyPaper = () => {
  const benefits = [
    {
      icon: <Clock className="w-12 h-12 text-[var(--color-primary)]" />,
      title: "Quick Decomposition",
      description: "Paper bags decompose in weeks, returning to the earth naturally without harmful residues. Plastic takes 400+ years."
    },
    {
      icon: <Recycle className="w-12 h-12 text-[var(--color-primary)]" />,
      title: "100% Recyclable",
      description: "Paper fibers can be recycled multiple times to create new products, supporting a circular economy."
    },
    {
      icon: <Leaf className="w-12 h-12 text-[var(--color-primary)]" />,
      title: "Bio-Based Material",
      description: "Made from renewable wood pulp from sustainably managed forests, not fossil fuels."
    },
    {
      icon: <Ban className="w-12 h-12 text-[var(--color-primary)]" />,
      title: "Toxin Free",
      description: "No harmful microplastics released into our oceans and food chains during breakdown."
    }
  ];

  return (
    <section id="why-paper" className="section bg-white">
      <div className="container text-center">
        <div className="max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Why Choose Paper?</h2>
          <p className="text-lg text-[var(--color-text-med)]">
            The choice is simple. Paper bags offer a sustainable alternative that aligns with nature rather than fighting against it.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {benefits.map((item, index) => (
            <div key={index} className="p-8 rounded-2xl bg-[var(--color-bg-light)] hover:shadow-xl transition-shadow duration-300 border border-transparent hover:border-[var(--color-accent-light)]">
              <div className="mb-6 flex justify-center">{item.icon}</div>
              <h3 className="text-xl font-bold mb-3">{item.title}</h3>
              <p className="text-[var(--color-text-med)] text-sm leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyPaper;
