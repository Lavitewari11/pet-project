import { Link } from 'react-router-dom';
import { APP_NAME, NAV_LINKS, SOCIAL_LINKS } from '../../utils/constants';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-paw-brown text-orange-50 mt-auto">
      <div className="container mx-auto px-4 py-12">
        <div className="row g-4">
          {/* Brand */}
          <div className="col-lg-4">
            <div className="flex items-center gap-2 mb-3">
              <span className="w-10 h-10 rounded-xl bg-orange-500 flex items-center justify-center">
                <i className="bi bi-heart-fill text-white" />
              </span>
              <span className="font-display text-2xl font-bold">{APP_NAME}</span>
            </div>
            <p className="text-orange-100/80 text-sm leading-relaxed">
              Connecting loving families with pets in need. Every adoption saves a life and
              creates a forever friendship.
            </p>
            <div className="flex gap-3 mt-4">
              {SOCIAL_LINKS.map((social) => (
                <a
                  key={social.label}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-orange-500 transition-colors"
                  aria-label={social.label}
                >
                  <i className={`bi ${social.icon}`} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick links */}
          <div className="col-6 col-lg-2">
            <h5 className="font-display font-bold mb-3">Quick Links</h5>
            <ul className="list-unstyled space-y-2">
              {NAV_LINKS.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-orange-100/80 hover:text-white text-sm transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link to="/adopt" className="text-orange-100/80 hover:text-white text-sm">
                  Adopt a Pet
                </Link>
              </li>
            </ul>
          </div>

          {/* Support */}
          <div className="col-6 col-lg-3">
            <h5 className="font-display font-bold mb-3">Support</h5>
            <ul className="list-unstyled text-sm text-orange-100/80 space-y-2">
              <li>
                <Link to="/#donate" className="hover:text-white">
                  Donate
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-white">
                  Volunteer
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-white">
                  Partner With Us
                </Link>
              </li>
              <li>
                <a href="mailto:hello@pawfinder.org" className="hover:text-white">
                  hello@pawfinder.org
                </a>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div className="col-lg-3">
            <h5 className="font-display font-bold mb-3">Stay Updated</h5>
            <p className="text-sm text-orange-100/80 mb-3">
              Get adoption alerts and success stories in your inbox.
            </p>
            <form
              className="flex gap-2"
              onSubmit={(e) => {
                e.preventDefault();
                alert('Thanks for subscribing! 🐾');
              }}
            >
              <input
                type="email"
                placeholder="Your email"
                className="form-control form-control-sm rounded-pill bg-white/10 border-white/20 text-white placeholder:text-orange-200/60"
                required
              />
              <button type="submit" className="btn btn-sm btn-warning rounded-pill px-3">
                <i className="bi bi-send" />
              </button>
            </form>
          </div>
        </div>

        <hr className="border-white/20 my-8" />

        <div className="flex flex-col md:flex-row justify-between items-center gap-2 text-sm text-orange-100/70">
          <p>© {year} {APP_NAME}. All rights reserved. Made with 🧡 for animals.</p>
          <div className="flex gap-4">
            <a href="#privacy" className="hover:text-white">
              Privacy
            </a>
            <a href="#terms" className="hover:text-white">
              Terms
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
