import { Coffee, Camera, MessageCircle, Globe } from 'lucide-react';

const socialLinks = [
  { icon: Camera, href: '#', label: 'Instagram' },
  { icon: MessageCircle, href: '#', label: 'Facebook' },
  { icon: Globe, href: '#', label: 'Twitter' },
];

export default function Footer() {
  return (
    <footer className="bg-primary text-white py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Coffee className="w-8 h-8 text-amber-500" />
              <span className="text-xl font-semibold">Velvet Bean</span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">
              Crafting exceptional coffee experiences since 2018. Join us for a cup of something extraordinary.
            </p>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {['Menu', 'About', 'Gallery', 'Reservations', 'Contact'].map((link) => (
                <li key={link}>
                  <a
                    href={`#${link.toLowerCase()}`}
                    className="text-gray-400 hover:text-amber-500 transition-colors text-sm"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Hours</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>Monday - Friday</li>
              <li className="text-white">7:00 AM - 8:00 PM</li>
              <li className="mt-4">Saturday - Sunday</li>
              <li className="text-white">8:00 AM - 9:00 PM</li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Follow Us</h4>
            <div className="flex gap-4">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  className="p-2 bg-white/10 rounded-full hover:bg-amber-500 transition-colors"
                >
                  <social.icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 mt-12 pt-8 text-center text-sm text-gray-400">
          <p>&copy; {new Date().getFullYear()} Velvet Bean. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}