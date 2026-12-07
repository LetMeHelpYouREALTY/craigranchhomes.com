import HyperlocalLanding from '@/components/sections/hyperlocal-landing';
import { ZIP_89031_FAQS } from '@/lib/hyperlocal-faqs';
import { generateMetadata as genMetadata } from '@/lib/metadata';
import { SITE_NAP } from '@/lib/site-nap';

export const revalidate = 604800;

export const metadata = genMetadata({
  title:
    'Craig Ranch 89031 Real Estate | North Las Vegas ZIP Code Guide',
  description:
    'Craig Ranch real estate in ZIP 89031, North Las Vegas. Market context, buyer/seller services, and NAP-matched contact for Dr. Jan Duffy at (702) 820-5408.',
  keywords:
    'Craig Ranch 89031, 89031 real estate, North Las Vegas 89031 homes, Craig Ranch ZIP code',
  path: '/craig-ranch-89031-real-estate',
});

export default function CraigRanch89031Page() {
  return (
    <HyperlocalLanding
      path='/craig-ranch-89031-real-estate'
      schemaId='zip-89031-schema'
      serviceType='RealEstateService'
      h1='Craig Ranch Real Estate in ZIP 89031'
      intro='ZIP 89031 is the primary community ZIP for many Craig Ranch addresses in North Las Vegas. Use this guide with MLS search and hyperlocal comps from Dr. Jan Duffy.'
      directAnswer={{
        question: 'Is Craig Ranch in ZIP code 89031?',
        answer:
          `Many Craig Ranch homes are in North Las Vegas ZIP 89031. The Craig Ranch Homes office for this site is at ${SITE_NAP.addressLine}. Search both the community name and 89031 for fuller inventory. Call ${SITE_NAP.phoneDisplay}.`,
        bullets: [
          'Community focus: Craig Ranch master-planned streets',
          'ZIP focus: 89031 for broader North Las Vegas coverage',
          'Office ZIP: 89032 at Lone Mountain Road',
        ],
      }}
      sections={[
        {
          heading: 'How to search 89031 + Craig Ranch together',
          body: 'Portals sometimes label listings by city only. A Craig Ranch REALTOR® filters by subdivision, map polygon, and ZIP so you do not miss homes one street outside a portal’s tag.',
          bullets: [
            'Map polygon around Craig Ranch streets plus 89031 radius',
            'Confirm HOA and school assignment per address',
            'Use RealScout alerts for both community and ZIP filters',
          ],
        },
        {
          heading: 'Market numbers to watch in 89031',
          body: 'Track median sale price, days on market, and active inventory for your price band. Pair national headlines with the Craig Ranch market report before you price or offer.',
        },
        {
          heading: 'Office vs community ZIP—why both matter for NAP',
          body: `Listings and lifestyle content center on Craig Ranch / 89031. Google Business Profile NAP for this site matches the verified office at ${SITE_NAP.streetAddress}, ${SITE_NAP.city}, ${SITE_NAP.region} ${SITE_NAP.postalCode}.`,
        },
        {
          heading: 'Next steps for buyers and sellers',
          body: 'Buyers: open the homes hub and set alerts. Sellers: start with a valuation, then the sell guide. Investors: confirm rental rules in the HOA packet before bidding.',
        },
      ]}
      faqs={ZIP_89031_FAQS}
      primaryCta={{ href: '/homes', label: '89031 / Craig Ranch Homes' }}
      secondaryCta={{
        href: '/craig-ranch-market-report',
        label: 'Local Market Report',
      }}
    />
  );
}
