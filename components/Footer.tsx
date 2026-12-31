import Link from 'next/link'
import Image from 'next/image'

export default function Footer() {
  return (
    <footer className="mt-20">
      <div className="w-full bg-gray-900">
        <div className="container-custom py-14 md:py-16">
          {/* Main Footer Content */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-12 mb-12">
            {/* Brand Section - Takes more space */}
            <div className="md:col-span-4">
              <h2 className="text-xl font-bold text-white mt-0 mb-4 flex items-center gap-3">
                <Image 
                  src="/logo-white.png" 
                  alt="" 
                  width={32} 
                  height={32}
                  className="h-6 w-auto"
                />
                Metallography.org
              </h2>
              <p className="text-base text-gray-300 leading-relaxed mb-6 max-w-md">
                Free educational resources and guides for metallographic sample preparation. 
                Expert techniques, best practices, and comprehensive guides.
              </p>
            </div>
            
            {/* Learn Section */}
            <div className="md:col-span-2">
              <h3 className="text-white font-semibold mt-0 mb-4 text-sm">Learn</h3>
              <ul className="space-y-3">
                <li><Link href="/guides" className="text-gray-400 hover:text-white transition-colors text-sm">Guides</Link></li>
                <li><Link href="/resources" className="text-gray-400 hover:text-white transition-colors text-sm">Resources</Link></li>
                <li><Link href="/tools" className="text-gray-400 hover:text-white transition-colors text-sm">Tools</Link></li>
                <li><Link href="/blog" className="text-gray-400 hover:text-white transition-colors text-sm">Blog</Link></li>
                <li><Link href="/glossary" className="text-gray-400 hover:text-white transition-colors text-sm">Glossary</Link></li>
                <li><Link href="/materials-prep" className="text-gray-400 hover:text-white transition-colors text-sm">Materials Prep ELN</Link></li>
              </ul>
            </div>
            
            {/* Databases Section */}
            <div className="md:col-span-2">
              <h3 className="text-white font-semibold mt-0 mb-4 text-sm">Databases</h3>
              <ul className="space-y-3">
                <li><Link href="/materials" className="text-gray-400 hover:text-white transition-colors text-sm">Materials</Link></li>
                <li><Link href="/etchants" className="text-gray-400 hover:text-white transition-colors text-sm">Etchants</Link></li>
                <li><Link href="/standards" className="text-gray-400 hover:text-white transition-colors text-sm">Standards</Link></li>
                <li><Link href="/microstructures" className="text-gray-400 hover:text-white transition-colors text-sm">Microstructure Gallery</Link></li>
              </ul>
            </div>
            
            {/* Info Section */}
            <div className="md:col-span-2">
              <h3 className="text-white font-semibold mt-0 mb-4 text-sm">Info</h3>
              <ul className="space-y-3">
                <li><Link href="/about" className="text-gray-400 hover:text-white transition-colors text-sm">About</Link></li>
                <li><Link href="/contact" className="text-gray-400 hover:text-white transition-colors text-sm">Contact</Link></li>
                <li><Link href="/quote" className="text-gray-400 hover:text-white transition-colors text-sm">Request Quote</Link></li>
                <li>
                  <Link href="/guides?category=Material-Specific" className="text-gray-400 hover:text-white transition-colors text-sm">
                    Procedure Guides
                  </Link>
                </li>
              </ul>
            </div>
            
            {/* External Sites Section */}
            <div className="md:col-span-2">
              <h3 className="text-white font-semibold mt-0 mb-4 text-sm">Our Sites</h3>
              <ul className="space-y-3">
                <li>
                  <Link href="https://metallographic.com" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition-colors text-sm">
                    Metallographic.com
                  </Link>
                </li>
                <li>
                  <Link href="https://shop.metallographic.com" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition-colors text-sm">
                    Shop Consumables
                  </Link>
                </li>
                <li>
                  <Link href="https://metallographic.com/equipment" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition-colors text-sm">
                    Shop Equipment
                  </Link>
                </li>
              </ul>
            </div>
          </div>
          
          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-3 justify-center mb-8">
            <Link 
              href="https://www.metallographic.com" 
              target="_blank"
              rel="noopener noreferrer"
              className="btn-tertiary text-center whitespace-nowrap"
            >
              Metallographic.com
            </Link>
            <Link 
              href="https://shop.metallographic.com" 
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary text-center whitespace-nowrap"
            >
              Shop Consumables
            </Link>
            <Link 
              href="https://metallographic.com/equipment" 
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary text-center whitespace-nowrap"
            >
              Browse Equipment
            </Link>
          </div>
          
          {/* Bottom Bar */}
          <div className="border-t border-gray-800 pt-8">
            <div className="flex flex-col md:flex-row justify-between items-center gap-4">
              <div className="flex flex-col md:flex-row items-baseline gap-2 md:gap-3">
                <span className="text-sm text-gray-500">
                  &copy; {new Date().getFullYear()} Metallography.org. All rights reserved.
                </span>
                <span className="hidden md:inline text-gray-600">•</span>
                <span className="text-sm text-gray-500">
                  Owned and operated by{' '}
                  <Link 
                    href="https://metallographic.com" 
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-gray-400 hover:text-white transition-colors"
                  >
                    PACE Technologies Corporation
                  </Link>
                </span>
              </div>
              <div className="flex items-center gap-6 text-sm">
                <Link 
                  href="/privacy" 
                  className="text-gray-400 hover:text-white transition-all duration-200 hover:underline underline-offset-4 decoration-gray-500 hover:decoration-white"
                >
                  Privacy
                </Link>
                <Link 
                  href="/terms" 
                  className="text-gray-400 hover:text-white transition-all duration-200 hover:underline underline-offset-4 decoration-gray-500 hover:decoration-white"
                >
                  Terms
                </Link>
                <Link 
                  href="/site-map" 
                  className="text-gray-400 hover:text-white transition-all duration-200 hover:underline underline-offset-4 decoration-gray-500 hover:decoration-white"
                >
                  Sitemap
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}

