import { FiTwitter, FiInstagram, FiLinkedin, FiYoutube } from "react-icons/fi";

const footerLinks = {
  Company: ["About", "Careers", "Blog", "Press", "Contact"],
  Product: ["Features", "Rewards", "Credit Score", "UPI Payments", "CRED Coins"],
  Legal: ["Privacy Policy", "Terms of Service", "Cookie Policy", "Security"],
  Support: ["Help Center", "Community", "Status", "Contact Support"],
};

export default function Footer() {
  return (
    <footer className="bg-[#060606] border-t border-white/5 pt-20 pb-8">
      <div className="max-w-7xl mx-auto px-6">
        {/* Top */}
        <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-10 mb-16">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-9 h-9 bg-cred-gold flex items-center justify-center">
                <span className="font-bebas text-black text-xl">C</span>
              </div>
              <span className="font-bebas text-2xl tracking-widest gradient-text">CRED</span>
            </div>
            <p className="font-dm text-cred-gray text-sm leading-relaxed mb-6">
              Pay your credit card bills. Get rewarded. Join India's most exclusive members club.
            </p>
            {/* Social */}
            <div className="flex items-center gap-4">
              {[FiTwitter, FiInstagram, FiLinkedin, FiYoutube].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="w-9 h-9 border border-white/10 flex items-center justify-center text-cred-gray hover:text-cred-gold hover:border-cred-gold/40 transition-all duration-300 hover:bg-cred-gold/5"
                >
                  <Icon className="text-sm" />
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h4 className="font-syne font-bold text-cred-white text-sm uppercase tracking-widest mb-5">
                {category}
              </h4>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="font-dm text-cred-gray text-sm hover:text-cred-gold transition-colors duration-200"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* CTA Banner */}
        <div
          className="glass-card p-8 mb-12 flex flex-col md:flex-row items-center justify-between gap-6 border-cred-gold/20"
          style={{ background: "linear-gradient(135deg, rgba(200,169,110,0.08) 0%, rgba(200,169,110,0.02) 100%)" }}
        >
          <div>
            <h3 className="font-bebas text-3xl md:text-4xl text-cred-white mb-1">
              READY TO JOIN THE CLUB?
            </h3>
            <p className="font-dm text-cred-gray text-sm">
              Download the app and start earning rewards today.
            </p>
          </div>
          <div className="flex gap-3">
            <button className="neopop-btn text-sm whitespace-nowrap">Download App</button>
            <button className="neopop-btn-outline text-sm whitespace-nowrap">Learn More</button>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="font-dm text-cred-gray text-xs">
            © 2024 CRED. All rights reserved. Built with ❤️ in India.
          </p>
          <div className="flex items-center gap-6">
            {["Privacy", "Terms", "Cookies"].map((item) => (
              <a
                key={item}
                href="#"
                className="font-dm text-cred-gray text-xs hover:text-cred-gold transition-colors"
              >
                {item}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
