import Link from 'next/link';
import { directionsHref, SITE_NAP } from '@/lib/site-nap';

export default function Footer() {
  return (
    <footer className='bg-[#0A2540] text-white py-12'>
      <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
        {/* Footer Content Grid */}
        <div className='grid md:grid-cols-4 gap-8'>
          {/* Company Info */}
          <div>
            <h3 className='text-2xl font-bold mb-4 text-white'>
              Craig Ranch Homes
            </h3>
            <p className='text-gray-300 leading-relaxed'>
              Your trusted partner in finding the perfect home in Craig Ranch.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className='text-lg font-semibold mb-4 text-white'>Quick Links</h4>
            <ul className='space-y-2'>
              <li>
                <Link
                  href='/homes'
                  className='text-white hover:underline transition-colors duration-200'
                >
                  Homes for Sale
                </Link>
              </li>
              <li>
                <Link
                  href='/buy-craig-ranch-homes'
                  className='text-white hover:underline transition-colors duration-200'
                >
                  Buy Craig Ranch
                </Link>
              </li>
              <li>
                <Link
                  href='/sell-craig-ranch'
                  className='text-white hover:underline transition-colors duration-200'
                >
                  Sell Craig Ranch
                </Link>
              </li>
              <li>
                <Link
                  href='/craig-ranch-realtor'
                  className='text-white hover:underline transition-colors duration-200'
                >
                  Craig Ranch REALTOR®
                </Link>
              </li>
              <li>
                <Link
                  href='/neighborhood'
                  className='text-white hover:underline transition-colors duration-200'
                >
                  Neighborhood
                </Link>
              </li>
              <li>
                <Link
                  href='/amenities#amenity-map'
                  className='text-white hover:underline transition-colors duration-200'
                >
                  Nearby Amenities
                </Link>
              </li>
              <li>
                <Link
                  href={directionsHref()}
                  className='text-white hover:underline transition-colors duration-200'
                >
                  Directions
                </Link>
              </li>
              <li>
                <Link
                  href={SITE_NAP.findAddressPath}
                  className='text-white hover:underline transition-colors duration-200'
                >
                  Enter an Address
                </Link>
              </li>
              <li>
                <Link
                  href='/market-data'
                  className='text-white hover:underline transition-colors duration-200'
                >
                  Market Data
                </Link>
              </li>
              <li>
                <Link
                  href='/market-insights'
                  className='text-white hover:underline transition-colors duration-200'
                >
                  Market Insights
                </Link>
              </li>
              <li>
                <Link
                  href='/home-valuation-craig-ranch'
                  className='text-white hover:underline transition-colors duration-200'
                >
                  Home Valuation
                </Link>
              </li>
              <li>
                <Link
                  href='/contact#contact-form'
                  className='text-white hover:underline transition-colors duration-200'
                >
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className='text-lg font-semibold mb-4 text-white'>Contact Info</h4>
            <ul className='space-y-2 text-white'>
              <li className='flex items-center'>
                <span className='mr-2' aria-hidden='true'>
                  📞
                </span>
                <a href='tel:7028205408' className='text-white hover:underline'>
                  (702) 820-5408
                </a>
              </li>
              <li className='flex items-center'>
                <span className='mr-2' aria-hidden='true'>
                  ✉️
                </span>
                <a
                  href='mailto:DrDuffy@CraigRanchHomes.com'
                  className='text-white hover:underline'
                >
                  DrDuffy@CraigRanchHomes.com
                </a>
              </li>
              <li className='flex items-center'>
                <span className='mr-2' aria-hidden='true'>
                  📍
                </span>
                {SITE_NAP.addressLine}
              </li>
              <li className='flex items-start'>
                <span className='mr-2' aria-hidden='true'>
                  🕐
                </span>
                {SITE_NAP.hoursLine}
              </li>
              <li>
                <Link
                  href={directionsHref()}
                  className='text-white hover:underline'
                >
                  Directions
                </Link>
                {' · '}
                <a
                  href={SITE_NAP.reviewsHref}
                  target='_blank'
                  rel='noopener noreferrer'
                  className='text-white hover:underline'
                >
                  View Google Reviews
                </a>
              </li>
            </ul>
          </div>

          {/* Social Media */}
          <div>
            <h4 className='text-lg font-semibold mb-4 text-white'>Follow Us</h4>
            <p className='text-sm text-gray-300 mb-4'>
              Follow us for Craig Ranch and Las Vegas real estate updates:
            </p>
            <div className='flex flex-wrap gap-4'>
              <Link
                href={SITE_NAP.facebookUrl}
                target='_blank'
                rel='noopener noreferrer'
                prefetch={false}
                className='text-gray-300 hover:text-white transition-colors duration-200 hover:scale-110 transform'
                aria-label='Facebook'
              >
                <svg
                  className='w-6 h-6'
                  fill='currentColor'
                  viewBox='0 0 24 24'
                >
                  <path d='M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z' />
                </svg>
              </Link>
              <Link
                href='https://www.instagram.com/drjanduffy'
                target='_blank'
                rel='noopener noreferrer'
                prefetch={false}
                className='text-gray-300 hover:text-white transition-colors duration-200 hover:scale-110 transform'
                aria-label='Instagram'
              >
                <svg
                  className='w-6 h-6'
                  fill='currentColor'
                  viewBox='0 0 24 24'
                >
                  <path d='M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z' />
                </svg>
              </Link>
              <Link
                href='https://www.youtube.com/@DrDuffy'
                target='_blank'
                rel='noopener noreferrer'
                prefetch={false}
                className='text-gray-300 hover:text-white transition-colors duration-200 hover:scale-110 transform'
                aria-label='YouTube'
              >
                <svg
                  className='w-6 h-6'
                  fill='currentColor'
                  viewBox='0 0 24 24'
                >
                  <path d='M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z' />
                </svg>
              </Link>
              <Link
                href='https://twitter.com/drjanduffy'
                target='_blank'
                rel='noopener noreferrer'
                prefetch={false}
                className='text-gray-300 hover:text-white transition-colors duration-200 hover:scale-110 transform'
                aria-label='Twitter'
              >
                <svg
                  className='w-6 h-6'
                  fill='currentColor'
                  viewBox='0 0 24 24'
                >
                  <path d='M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z' />
                </svg>
              </Link>
              <Link
                href='https://www.linkedin.com/in/lvrmembers'
                target='_blank'
                rel='noopener noreferrer'
                prefetch={false}
                className='text-gray-300 hover:text-white transition-colors duration-200 hover:scale-110 transform'
                aria-label='LinkedIn'
              >
                <svg
                  className='w-6 h-6'
                  fill='currentColor'
                  viewBox='0 0 24 24'
                >
                  <path d='M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z' />
                </svg>
              </Link>
              <Link
                href='https://www.tiktok.com/@dr.janduffy'
                target='_blank'
                rel='noopener noreferrer'
                prefetch={false}
                className='text-gray-300 hover:text-white transition-colors duration-200 hover:scale-110 transform'
                aria-label='TikTok'
              >
                <svg
                  className='w-6 h-6'
                  fill='currentColor'
                  viewBox='0 0 24 24'
                >
                  <path d='M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-5.2 1.74 2.89 2.89 0 012.31-4.64 2.93 2.93 0 01.88.13V9.4a6.84 6.84 0 00-1-.05A6.33 6.33 0 005 20.1a6.34 6.34 0 0010.86-4.43v-7a8.16 8.16 0 004.77 1.52v-3.4a4.85 4.85 0 01-1-.1z' />
                </svg>
              </Link>
              <Link
                href='https://www.pinterest.com/bhhsluxury'
                target='_blank'
                rel='noopener noreferrer'
                prefetch={false}
                className='text-gray-300 hover:text-white transition-colors duration-200 hover:scale-110 transform'
                aria-label='Pinterest'
              >
                <svg
                  className='w-6 h-6'
                  fill='currentColor'
                  viewBox='0 0 24 24'
                >
                  <path d='M12.017 0C5.396 0 .029 5.367.029 11.987c0 5.079 3.158 9.417 7.618 11.174-.105-.949-.199-2.403.041-3.439.219-.937 1.406-5.957 1.406-5.957s-.359-.72-.359-1.781c0-1.663.967-2.911 2.168-2.911 1.024 0 1.518.769 1.518 1.688 0 1.029-.653 2.567-.992 3.992-.285 1.193.6 2.165 1.775 2.165 2.128 0 3.768-2.245 3.768-5.487 0-2.861-2.063-4.869-5.008-4.869-3.41 0-5.409 2.562-5.409 5.199 0 1.033.394 2.143.889 2.741.099.12.112.225.085.345-.09.375-.293 1.199-.334 1.363-.053.225-.172.271-.402.165-1.495-.69-2.433-2.878-2.433-4.646 0-3.776 2.748-7.252 7.92-7.252 4.158 0 7.392 2.967 7.392 6.923 0 4.135-2.607 7.462-6.233 7.462-1.214 0-2.357-.629-2.746-1.378l-.748 2.853c-.271 1.043-1.002 2.35-1.492 3.146C9.57 23.812 10.763 24.009 12.017 24.009c6.624 0 11.99-5.367 11.99-11.988C24.007 5.367 18.641.001 12.017.001z' />
                </svg>
              </Link>
            </div>
          </div>
        </div>

        {/* Sister communities — reciprocal www links for network discovery */}
        <nav
          aria-label='Related communities by Dr. Jan Duffy'
          className='border-t border-gray-700 mt-8 pt-8'
        >
          <h4 className='text-lg font-semibold mb-4 text-white text-center md:text-left'>
            Related Las Vegas Valley communities
          </h4>
          <ul className='flex flex-wrap justify-center md:justify-start gap-x-5 gap-y-2 text-sm'>
            <li>
              <a
                href='https://www.delwebbnorthranchhomes.com'
                className='text-gray-300 hover:text-white hover:underline'
                rel='noopener noreferrer'
              >
                Del Webb North Ranch
              </a>
            </li>
            <li>
              <a
                href='https://www.silverstoneranchhomes.com'
                className='text-gray-300 hover:text-white hover:underline'
                rel='noopener noreferrer'
              >
                Silverstone Ranch Homes
              </a>
            </li>
            <li>
              <a
                href='https://www.heyberkshirehomes.com'
                className='text-gray-300 hover:text-white hover:underline'
                rel='noopener noreferrer'
              >
                Hey Berkshire Homes
              </a>
            </li>
            <li>
              <a
                href='https://www.searchforhomesvegas.com'
                className='text-gray-300 hover:text-white hover:underline'
                rel='noopener noreferrer'
              >
                Search for Homes Vegas
              </a>
            </li>
          </ul>
        </nav>

        {/* Footer Bottom */}
        <div className='border-t border-gray-700 mt-8 pt-8 text-center text-gray-100 space-y-2 text-sm'>
          <p>
            &copy; 2007-2026 Craig Ranch Homes. All rights
            reserved.
          </p>
          <p>&copy; 2025 BHH Affiliates, LLC.</p>
          <p className='text-xs text-gray-200 max-w-4xl mx-auto'>
            Real Estate Brokerage Services are offered through the network member
            franchisees of BHH Affiliates, LLC. Most franchisees are independently
            owned and operated. Berkshire Hathaway HomeServices and the Berkshire
            Hathaway HomeServices symbol are registered marks of Columbia Insurance
            Company, a Berkshire Hathaway affiliate.
          </p>
          <p className='text-xs text-gray-200'>
            Dr. Jan Duffy | Nevada Real Estate License #S.0197614.
          </p>
          <p className='text-xs text-gray-200'>Equal Housing Opportunity</p>
          <p className='text-xs text-gray-200'>
            BHH Affiliates, LLC is a Delaware limited liability company. Its
            principal office is located at 18500 Von Karman Ave, Suite 400, Irvine,
            California 92612 USA.
          </p>
        </div>
      </div>
    </footer>
  );
}
