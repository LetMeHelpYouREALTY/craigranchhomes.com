import Link from 'next/link';

const SERVICES = [
  {
    title: 'Buyer representation',
    body: 'Craig Ranch offer strategy, inspection negotiation, and RealScout alerts for ZIP 89031.',
    href: '/buy-craig-ranch-homes',
  },
  {
    title: 'Listing & selling',
    body: 'Pricing, prep, and marketing built for Craig Ranch comps and buyer demand.',
    href: '/sell-craig-ranch',
  },
  {
    title: 'Home valuation',
    body: 'Address-level range using local sales, days on market, and active competition.',
    href: '/home-valuation-craig-ranch',
  },
  {
    title: 'Relocation & PCS',
    body: 'Remote tours for out-of-area moves and Nellis AFB timelines into North Las Vegas.',
    href: '/relocate-to-craig-ranch-north-las-vegas',
  },
  {
    title: 'New construction',
    body: 'Compare builder inventory and lot premiums with Craig Ranch resale comps.',
    href: '/new-construction-craig-ranch',
  },
  {
    title: 'Investor underwriting',
    body: 'HOA rental rules, rent comps, and exit strategy for 89031 acquisitions.',
    href: '/craig-ranch-investment-properties',
  },
  {
    title: 'HOA due diligence',
    body: 'CC&Rs, fees, and resale packages reviewed before you offer or list.',
    href: '/craig-ranch-hoa',
  },
  {
    title: 'As-is / cash sale help',
    body: 'Timeline-first listing plans for Craig Ranch sellers who want speed or repairs deferred.',
    href: '/craig-ranch-as-is-home-sale',
  },
] as const;

type RealtorServicesGridProps = {
  title?: string;
  subtitle?: string;
};

export default function RealtorServicesGrid({
  title = 'Craig Ranch REALTOR® services',
  subtitle = 'Hyperlocal help for buyers and sellers in Craig Ranch, North Las Vegas—not a valley-wide brochure.',
}: RealtorServicesGridProps) {
  return (
    <section className='py-14 bg-white'>
      <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
        <div className='mb-10 max-w-3xl'>
          <h2 className='text-3xl font-bold text-[#0A2540] mb-3'>{title}</h2>
          <p className='text-lg text-gray-600'>{subtitle}</p>
        </div>
        <div className='grid sm:grid-cols-2 lg:grid-cols-4 gap-6'>
          {SERVICES.map((service) => (
            <Link
              key={service.href}
              href={service.href}
              className='group block border border-gray-200 p-6 rounded-lg hover:border-[#3A8DDE] transition-colors'
            >
              <h3 className='text-lg font-semibold text-[#0A2540] mb-2 group-hover:text-[#3A8DDE]'>
                {service.title}
              </h3>
              <p className='text-gray-600 text-sm leading-relaxed'>
                {service.body}
              </p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
