import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-dark-border bg-dark-bg mt-12">
      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-20 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="md:col-span-2">
            <Link
              href="/"
              className="font-display font-bold text-xl tracking-tight text-off-white inline-block"
            >
              NASTY NATE&apos;S<span className="text-primary">.</span>
            </Link>
            <p className="text-gray-text mt-3 max-w-sm">
              Murfreesboro&apos;s no-nonsense auto detailing crew. We make filthy
              rides showroom-clean — interior, exterior, every nasty corner.
            </p>
          </div>

          <div>
            <h4 className="font-display font-semibold text-off-white mb-4 text-sm uppercase tracking-wider">
              Site
            </h4>
            <ul className="space-y-2 text-sm text-gray-text">
              <li>
                <Link href="/" className="hover:text-primary transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/services" className="hover:text-primary transition-colors">
                  Services
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-primary transition-colors">
                  About
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-primary transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-display font-semibold text-off-white mb-4 text-sm uppercase tracking-wider">
              Contact
            </h4>
            <ul className="space-y-2 text-sm text-gray-text">
              <li>Murfreesboro, TN</li>
              <li>
                <a href="tel:+16155550100" className="hover:text-primary transition-colors">
                  (615) 555-0100
                </a>
              </li>
              <li>
                <a
                  href="mailto:hello@nastynatesdetailing.com"
                  className="hover:text-primary transition-colors break-all"
                >
                  hello@nastynatesdetailing.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-dark-border mt-10 pt-6 flex flex-col md:flex-row justify-between items-start md:items-center gap-3 text-xs text-gray-text">
          <p>
            &copy; {new Date().getFullYear()} Nasty Nate&apos;s Detailing. All
            rights reserved.
          </p>
          <p>Murfreesboro, TN &middot; Mobile detailing available</p>
        </div>
      </div>
    </footer>
  );
}
