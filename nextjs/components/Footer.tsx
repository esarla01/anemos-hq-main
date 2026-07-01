import Link from 'next/link';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const socials = [
    {
      name: 'Instagram',
      url: 'https://www.instagram.com/anemoshq?igsh=MThmajd4MGI0cTF2MQ%3D%3D&utm_source=qr',
    },
  ];

  return (
    <footer className="w-full bg-black border-t border-white/5">
      <div className="max-w-5xl mx-auto px-6 py-12">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-8 mb-8">
          {/* Brand */}
          <div className="space-y-2">
            <p className="font-heading text-lg font-bold text-white tracking-wide">ANEMOS</p>
            <p className="font-paragraph text-sm text-white/40">
              Personal air quality intelligence.
            </p>
          </div>

          {/* Social links */}
          <div className="flex flex-wrap gap-4">
            {socials.map((s) => (
              <a
                key={s.name}
                href={s.url}
                target="_blank"
                rel="noopener noreferrer"
                className="font-paragraph text-sm text-white/40 hover:text-[#00C2FF] transition-colors"
              >
                {s.name}
              </a>
            ))}
          </div>
        </div>

        {/* Bottom row */}
        <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-4">
            <p className="font-paragraph text-xs text-white/30">
              &copy; {currentYear} ANEMOS. All rights reserved.
            </p>
            <Link
              href="/privacy"
              className="font-paragraph text-xs text-white/30 hover:text-white/50 transition-colors"
            >
              Privacy Policy
            </Link>
          </div>
          <span className="inline-block px-3 py-1 bg-white/5 rounded-full text-xs font-heading text-white/40">
            Imperial College London
          </span>
        </div>
      </div>
    </footer>
  );
}
