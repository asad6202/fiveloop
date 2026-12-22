import React from 'react';
import { Link } from 'react-router-dom';
import { FaLinkedin } from 'react-icons/fa';
import fiveloopLogo from '../../assets/footer-logo.png';

const Footer = () => {
  return (
    <footer className="bg-navy text-white py-16 px-6 border-t border-border/10">
      <div className="mx-auto max-w-7xl">
        {/* Main Footer Links - 4 Columns Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Column 1: Brand */}
          <div className="flex flex-col gap-4">
            <Link to="/" className="w-fit transition-opacity duration-200 hover:opacity-90">
              <img src={fiveloopLogo} alt="FiveLoop" className='h-20 w-auto'/>
            </Link>
            <p className="text-white/60 text-sm leading-relaxed max-w-xs">
              A boutique team of engineers & designers building modern digital products.
            </p>
          </div>

          {/* Column 2: Services */}
          <div>
            <h6 className="text-sm font-semibold uppercase tracking-wider mb-4 text-white">Services</h6>
            <ul className="flex flex-col gap-3 text-sm text-white/60">
              <li>
                <Link to="/services" className="hover:text-gold transition-colors duration-150">Full Stack Dev</Link>
              </li>
              <li>
                <Link to="/services" className="hover:text-gold transition-colors duration-150">SaaS & MVP</Link>
              </li>
              <li>
                <Link to="/services" className="hover:text-gold transition-colors duration-150">Real-time Apps</Link>
              </li>
              <li>
                <Link to="/services" className="hover:text-gold transition-colors duration-150">Legacy Systems</Link>
              </li>
              <li>
                <Link to="/services" className="hover:text-gold transition-colors duration-150">API Integration</Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Company */}
          <div>
            <h6 className="text-sm font-semibold uppercase tracking-wider mb-4 text-white">Company</h6>
            <ul className="flex flex-col gap-3 text-sm text-white/60">
              <li>
                <Link to="/" className="hover:text-gold transition-colors duration-150">Home</Link>
              </li>
              <li>
                <Link to="/case-studies" className="hover:text-gold transition-colors duration-150">Case Studies</Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-gold transition-colors duration-150">About</Link>
              </li>
              <li>
                <Link to="/blogs" className="hover:text-gold transition-colors duration-150">Blog</Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-gold transition-colors duration-150">Contact</Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Contact & Socials */}
          <div className="flex flex-col gap-4">
            <h6 className="text-sm font-semibold uppercase tracking-wider mb-2 text-white">Contact</h6>
            <div className="flex flex-col gap-2 text-sm text-white/60">
              <a href="mailto:info@thefiveloop.com" className="hover:text-gold transition-colors duration-150">
                info@thefiveloop.com
              </a>
              <span>KickStart Co Working Space, Nawab Town, Raiwind Road, Lahore</span>
            </div>
            <div className="flex gap-4 mt-2 text-sm text-white/60">
              <a href="https://www.linkedin.com/company/fiveloop1122/posts/?feedView=all" target="_blank" rel="noopener noreferrer" className="hover:text-gold transition-colors duration-150 flex items-center" aria-label="LinkedIn">
              <FaLinkedin size={20} className="mr-2" /></a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white/20 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-white/60">
          <span>© 2026 FiveLoop. All rights reserved.</span>
          <div className="flex gap-4">
            <a href="#" className="hover:text-gold transition-colors duration-150">Privacy Policy</a>
            <span>·</span>
            <a href="#" className="hover:text-gold transition-colors duration-150">Terms</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;