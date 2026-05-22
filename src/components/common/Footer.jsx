import { Facebook, Instagram, Linkedin, Mail, MapPin, Phone, ShoppingBag, Twitter, Youtube, ExternalLink } from "lucide-react";
import React from "react";
import { Link } from "react-router-dom";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const footerSections = [
    {
      title: "Shop",
      links: [
        { label: "All Products", to: "/shop", description: "Browse our complete collection" },
        { label: "New Arrivals", to: "/new-arrivals", description: "Latest additions" },
        { label: "Best Sellers", to: "/best-sellers", description: "Most popular items" },
        { label: "Sale", to: "/shop?filter=sale", description: "Limited time offers" },
      ]
    },
    {
      title: "Account",
      links: [
        { label: "My Account", to: "/account", description: "Manage your profile" },
        { label: "Order History", to: "/orders", description: "Track your orders" },
        { label: "Wishlist", to: "/wishlist", description: "Saved items" },
        { label: "Cart", to: "/cart", description: "View your cart" },
      ]
    },
    {
      title: "Support",
      links: [
        { label: "Contact Us", to: "/contact", description: "Get in touch" },
        { label: "FAQs", to: "/faq", description: "Frequently asked questions" },
        { label: "Shipping Info", to: "/shipping", description: "Delivery details" },
        { label: "Returns", to: "/returns", description: "Easy returns policy" },
      ]
    },
    {
      title: "Company",
      links: [
        { label: "About Us", to: "/about", description: "Our story & mission" },
        { label: "Careers", to: "/careers", description: "Join our team" },
        { label: "Press", to: "/press", description: "News & media" },
        { label: "Blog", to: "/blog", description: "Style & lifestyle" },
      ]
    }
  ];

  const socialLinks = [
    { label: "Instagram", href: "#", icon: Instagram },
    { label: "Facebook", href: "#", icon: Facebook },
    { label: "Twitter", href: "#", icon: Twitter },
    { label: "LinkedIn", href: "#", icon: Linkedin },
    { label: "YouTube", href: "#", icon: Youtube },
  ];

  return (
    <footer className="bg-gradient-to-b from-gray-900 via-gray-900 to-black text-white">
      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 lg:gap-12">
          {/* Brand Column */}
          <div className="col-span-2 md:col-span-3 lg:col-span-2">
            <Link to="/" className="flex items-center gap-3 mb-6 group">
              <div className="w-12 h-12 bg-gradient-to-br from-primary-500 to-secondary-500 rounded-xl flex items-center justify-center shadow-lg group-hover:shadow-xl transition-shadow duration-300">
                <ShoppingBag className="w-6 h-6 text-white" />
              </div>
              <span className="text-2xl font-bold bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
                Marketly
              </span>
            </Link>
            <p className="text-gray-400 mb-6 leading-relaxed max-w-sm">
              Thoughtfully selected basics for workdays, weekends, and everything in between. Quality meets style.
            </p>

            {/* Social Links */}
            <div className="flex items-center gap-3">
              {socialLinks.map(({ label, href, icon: Icon }) => (
                <a
                  key={label}
                  href={href}
                  className="w-10 h-10 flex items-center justify-center rounded-full bg-white/5 border border-white/10 text-gray-400 hover:bg-primary-500 hover:border-primary-500 hover:text-white transition-all duration-300 hover:-translate-y-1"
                  aria-label={label}
                >
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>

          {/* Navigation Columns */}
          {footerSections.map((section) => (
            <div key={section.title}>
              <h4 className="text-white font-bold text-lg mb-4">{section.title}</h4>
              <ul className="space-y-3">
                {section.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      to={link.to}
                      className="text-gray-400 hover:text-white transition-colors duration-200 flex items-start gap-2 group"
                    >
                      <span className="mt-1 w-1 h-1 rounded-full bg-primary-500 opacity-0 group-hover:opacity-100 transition-opacity" />
                      <div>
                        <div className="font-medium">{link.label}</div>
                        <div className="text-xs text-gray-500 mt-0.5 hidden sm:block">{link.description}</div>
                      </div>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Contact Info */}
        <div className="mt-12 pt-8 border-t border-white/10">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <a href="mailto:support@marketly.com" className="flex items-center gap-3 text-gray-400 hover:text-white transition-colors group">
              <div className="w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center group-hover:bg-primary-500/20 transition-colors">
                <Mail size={18} className="group-hover:text-primary-400" />
              </div>
              <div>
                <div className="text-sm text-gray-500">Email us</div>
                <div className="font-medium">support@marketly.com</div>
              </div>
            </a>
            <a href="tel:+1234567890" className="flex items-center gap-3 text-gray-400 hover:text-white transition-colors group">
              <div className="w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center group-hover:bg-primary-500/20 transition-colors">
                <Phone size={18} className="group-hover:text-primary-400" />
              </div>
              <div>
                <div className="text-sm text-gray-500">Call us</div>
                <div className="font-medium">+1 (234) 567-890</div>
              </div>
            </a>
            <div className="flex items-center gap-3 text-gray-400">
              <div className="w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center">
                <MapPin size={18} />
              </div>
              <div>
                <div className="text-sm text-gray-500">Visit us</div>
                <div className="font-medium">24 Market Street, NY</div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-white/10">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="text-gray-400 text-sm">
              © {currentYear} Marketly. All rights reserved.
            </div>
            <div className="flex items-center gap-6 text-sm">
              <Link to="/privacy" className="text-gray-400 hover:text-white transition-colors">
                Privacy Policy
              </Link>
              <Link to="/terms" className="text-gray-400 hover:text-white transition-colors">
                Terms of Service
              </Link>
              <Link to="/cookies" className="text-gray-400 hover:text-white transition-colors">
                Cookie Policy
              </Link>
            </div>
          </div>

          {/* Trust Badges */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-6 text-gray-500 text-sm">
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 flex items-center justify-center rounded bg-green-500/20 text-green-400">
                <svg fill="currentColor" viewBox="0 0 20 20" className="w-4 h-4">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
              </div>
              <span>Secure Checkout</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 flex items-center justify-center rounded bg-blue-500/20 text-blue-400">
                <svg fill="currentColor" viewBox="0 0 20 20" className="w-4 h-4">
                  <path d="M4 4a2 2 0 00-2 2v1h16V6a2 2 0 00-2-2H4z" />
                  <path fillRule="evenodd" d="M18 9H2v5a2 2 0 002 2h12a2 2 0 002-2V9zM4 13a1 1 0 011-1h1a1 1 0 110 2H5a1 1 0 01-1-1zm5-1a1 1 0 100 2h1a1 1 0 100-2H9z" clipRule="evenodd" />
                </svg>
              </div>
              <span>Free Shipping $75+</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 flex items-center justify-center rounded bg-yellow-500/20 text-yellow-400">
                <svg fill="currentColor" viewBox="0 0 20 20" className="w-4 h-4">
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
              </div>
              <span>4.8/5 Rating</span>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Gradient Accent */}
      <div className="h-1 bg-gradient-to-r from-primary-500 via-secondary-500 to-primary-500" />
    </footer>
  );
}
