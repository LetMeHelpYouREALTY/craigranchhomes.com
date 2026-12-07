import HyperlocalLanding from '@/components/sections/hyperlocal-landing';
import { HOUSING_TYPE_FAQS } from '@/lib/hyperlocal-faqs';
import { generateMetadata as genMetadata } from '@/lib/metadata';

export const revalidate = 604800;

export const metadata = genMetadata({
  title:
    'Craig Ranch Single-Family vs Townhome | Housing Type Comparison',
  description:
    'Compare Craig Ranch single-family homes and townhome-style inventory by HOA dues, yard, garage, and resale comps. Guidance from Dr. Jan Duffy. Call (702) 820-5408.',
  keywords:
    'Craig Ranch townhomes, Craig Ranch single family homes, 89031 housing types, North Las Vegas townhome vs house',
  path: '/craig-ranch-single-family-vs-townhome',
});

export default function CraigRanchHousingTypePage() {
  return (
    <HyperlocalLanding
      path='/craig-ranch-single-family-vs-townhome'
      schemaId='housing-type-schema'
      serviceType='BuyerRepresentation'
      h1='Craig Ranch Single-Family vs Townhome'
      intro='Craig Ranch and ZIP 89031 inventory mixes detached homes with attached or townhome-style product. Compare maintenance, HOA rules, and exit comps before you lock a search.'
      directAnswer={{
        question: 'Should I buy a single-family home or a townhome in Craig Ranch?',
        answer:
          'Choose based on yard preference, HOA dues, exterior maintenance responsibility, garage needs, and resale comps in the same price band. Confirm lot type and association rules on each MLS listing—labels vary by collection. Call (702) 820-5408 for a side-by-side.',
        bullets: [
          'Detached homes often trade yard and privacy for higher exterior upkeep',
          'Attached product can lower maintenance but may raise HOA dues',
          'Always verify rental and architectural rules before investor offers',
        ],
      }}
      sections={[
        {
          heading: 'Objective filters that matter more than labels',
          body: 'Marketing words like “luxury townhome” or “estate” do not price a Craig Ranch deal. We compare square footage, beds/baths, garage count, HOA fee, and recent sold comps so tradeoffs show up in dollars and monthly payment.',
          bullets: [
            'Lot size and who maintains the exterior',
            'Parking: 2-bay garage vs shared or limited stalls',
            'HOA transfer fees and rental caps when investing',
          ],
        },
        {
          heading: 'Resale and exit strategy',
          body: 'Exit comps should match housing type. A detached Craig Ranch sale is not a perfect proxy for an attached unit at the same list price. We pull same-type comps before you offer or list.',
        },
        {
          heading: 'How this ties to new construction',
          body: 'Builder collections near Craig Ranch may offer both product types with incentives. Stack those numbers beside resale inventory so you see the true cost of a yard, a lot premium, or a faster close.',
        },
      ]}
      faqs={HOUSING_TYPE_FAQS}
      primaryCta={{ href: '/homes', label: 'Browse Craig Ranch Inventory' }}
      secondaryCta={{ href: '/craig-ranch-hoa', label: 'HOA Guide' }}
    />
  );
}
