import React from 'react';
import { Facebook, Twitter, Instagram, Linkedin, Mail, Phone, MapPin } from 'lucide-react';

const Footer = () => {
  return (
    <footer id="contact" className="bg-[var(--color-primary-dark)] text-white pt-20 pb-10">
      <div className="container grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
        {/* Brand */}
        <div>
          <h2 className="text-2xl font-heading font-bold mb-6 flex items-center gap-2">
            PaperFirst
          </h2>
          <p className="text-gray-400 mb-6">
            Leading the way in sustainable packaging solutions. Making the world plastic-free, one bag at a time.
          </p>
          <div className="flex gap-4">
            <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-[var(--color-accent)] transition-colors">
              <Facebook size={20} />
            </a>
            <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-[var(--color-accent)] transition-colors">
              <Instagram size={20} />
            </a>
            <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-[var(--color-accent)] transition-colors">
              <Linkedin size={20} />
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-lg font-bold mb-6">Quick Links</h3>
          <ul className="space-y-4 text-gray-400">
            <li><a href="#home" className="hover:text-[var(--color-accent)] transition-colors">Home</a></li>
            <li><a href="#about" className="hover:text-[var(--color-accent)] transition-colors">About Us</a></li>
            <li><a href="#products" className="hover:text-[var(--color-accent)] transition-colors">Products</a></li>
            <li><a href="#blog" className="hover:text-[var(--color-accent)] transition-colors">Sustainability Blog</a></li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 className="text-lg font-bold mb-6">Contact Us</h3>
          <ul className="space-y-4 text-gray-400">
            <li className="flex items-start gap-3">
              <MapPin className="shrink-0 text-[var(--color-accent)]" size={20} />
              <span>123 Green Estate, Eco City,<br />Sustainable State, 560001</span>
            </li>
            <li className="flex items-center gap-3">
              <Phone className="shrink-0 text-[var(--color-accent)]" size={20} />
              <span>+91 98765 43210</span>
            </li>
            <li className="flex items-center gap-3">
              <Mail className="shrink-0 text-[var(--color-accent)]" size={20} />
              <span>hello@paperfirst.com</span>
            </li>
          </ul>
        </div>

        {/* Newsletter */}
        <div>
          <h3 className="text-lg font-bold mb-6">Newsletter</h3>
          <p className="text-gray-400 mb-4">Subscribe for updates on eco-friendly packaging trends.</p>
          <form className="flex flex-col gap-3">
            <input 
              type="email" 
              placeholder="Your email address" 
              className="bg-white/10 border border-white/20 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-[var(--color-accent)]"
            />
            <button className="btn btn-secondary justify-center">
              Subscribe
            </button>
          </form>
        </div>
      </div>

      <div className="container border-t border-white/10 pt-8 text-center text-gray-500 text-sm">
        <p>&copy; {new Date().getFullYear()} PaperFirst. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
