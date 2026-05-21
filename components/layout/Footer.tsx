import { Linkedin, Github, Mail } from 'lucide-react'

const footerLinks = {
  Project: [
    { label: 'About', href: '#about' },
    { label: 'How It Works', href: '#how-it-works' },
    { label: 'Technology', href: '#technology' },
    { label: 'Equipment', href: '#equipment' },
  ],
  Research: [
    { label: 'Impact Data', href: '#impact' },
    { label: 'Gallery', href: '#gallery' },
    { label: 'FAQ', href: '#faq' },
    { label: 'Contact', href: '#contact' },
  ],
  Team: [
    { label: 'Meet the Team', href: '#team' },
    { label: 'University of Exeter', href: '#about' },
    { label: 'GitHub', href: '#' },
    { label: 'LinkedIn', href: '#' },
  ],
}

/* Small logo mark for footer */
function FooterLogo() {
  return (
    <svg width="36" height="24" viewBox="0 0 120 78" fill="none" xmlns="http://www.w3.org/2000/svg">
      <line x1="10" y1="39" x2="40" y2="39" stroke="#3D7A58" strokeWidth="5.5" strokeLinecap="round"/>
      <line x1="80" y1="39" x2="110" y2="39" stroke="#3D7A58" strokeWidth="5.5" strokeLinecap="round"/>
      <line x1="40" y1="39" x2="46" y2="24" stroke="#3D7A58" strokeWidth="4" strokeLinecap="round"/>
      <line x1="80" y1="39" x2="74" y2="24" stroke="#3D7A58" strokeWidth="4" strokeLinecap="round"/>
      <line x1="40" y1="39" x2="46" y2="54" stroke="#3D7A58" strokeWidth="4" strokeLinecap="round"/>
      <line x1="80" y1="39" x2="74" y2="54" stroke="#3D7A58" strokeWidth="4" strokeLinecap="round"/>
      <ellipse cx="10" cy="39" rx="10" ry="4.5" fill="#3D7A58"/>
      <ellipse cx="10" cy="39" rx="3" ry="10" fill="#3D7A58" opacity="0.5"/>
      <circle cx="10" cy="39" r="3.5" fill="#1A3B29"/>
      <ellipse cx="110" cy="39" rx="10" ry="4.5" fill="#3D7A58"/>
      <ellipse cx="110" cy="39" rx="3" ry="10" fill="#3D7A58" opacity="0.5"/>
      <circle cx="110" cy="39" r="3.5" fill="#1A3B29"/>
      <circle cx="60" cy="39" r="22" fill="#3D7A58"/>
      <circle cx="60" cy="39" r="15" fill="#1A3B29"/>
      <rect x="57" y="28" width="6" height="22" rx="2" fill="#3D7A58"/>
      <rect x="49" y="36" width="22" height="6" rx="2" fill="#3D7A58"/>
    </svg>
  )
}

export default function Footer() {
  return (
    <footer className="bg-brand-deep text-white pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 mb-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <FooterLogo />
              <div className="flex flex-col leading-none">
                <span className="font-brand font-black uppercase tracking-widest text-brand-light text-sm">Paradrone</span>
                <span className="font-brand font-black uppercase tracking-[0.25em] text-brand-muted text-[9px]">Systems</span>
              </div>
            </div>
            <p className="text-brand-muted text-sm leading-relaxed max-w-xs mb-6">
              An autonomous emergency response drone system delivering life-saving medical equipment faster than traditional ambulances. University of Exeter, 2024–2025.
            </p>
            <div className="flex items-center gap-2.5">
              {/* Instagram */}
              <a
                href="https://www.instagram.com/p/DXbncIKCKSg/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-lg bg-brand-dark border border-brand/30 flex items-center justify-center text-brand-muted hover:text-white hover:border-brand-light transition-all"
                aria-label="Instagram"
              >
                <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
                  <circle cx="12" cy="12" r="4"/>
                  <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor" stroke="none"/>
                </svg>
              </a>
              {[Linkedin, Github, Mail].map((Icon, i) => (
                <a
                  key={i}
                  href={i === 2 ? 'mailto:lr682@exeter.ac.uk' : '#'}
                  className="w-8 h-8 rounded-lg bg-brand-dark border border-brand/30 flex items-center justify-center text-brand-muted hover:text-white hover:border-brand-light transition-all"
                  aria-label="Social link"
                >
                  <Icon className="w-3.5 h-3.5" />
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h4 className="font-brand font-black text-brand-light text-xs tracking-widest mb-4 uppercase">
                {category}
              </h4>
              <ul className="space-y-2.5">
                {links.map((link) => (
                  <li key={link.label}>
                    <a href={link.href} className="text-brand-muted hover:text-white text-sm transition-colors">
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="pt-8 border-t border-brand-dark flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-brand-muted/60 text-xs">© 2025 Paradrone Systems. All rights reserved.</p>
          <p className="text-brand-muted/60 text-xs text-center">
            University of Exeter Engineering Project — For academic and demonstration purposes only.
          </p>
        </div>
      </div>
    </footer>
  )
}
