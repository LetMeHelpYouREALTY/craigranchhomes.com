import HyperlocalLanding from '@/components/sections/hyperlocal-landing';
import { AS_IS_SALE_FAQS } from '@/lib/hyperlocal-faqs';
import { generateMetadata as genMetadata } from '@/lib/metadata';

export const revalidate = 604800;

export const metadata = genMetadata({
  title: 'Sell a Craig Ranch Home As-Is | Cash & Timeline Strategies',
  description:
    'Sell your Craig Ranch home as-is with clear pricing, disclosures, and timeline options. Dr. Jan Duffy compares cash vs financed offers so net proceeds stay honest. Call (702) 820-5408.',
  keywords:
    'sell Craig Ranch home as-is, Craig Ranch cash offer, North Las Vegas as-is sale, Craig Ranch seller timeline',
  path: '/craig-ranch-as-is-home-sale',
});

export default function CraigRanchAsIsSalePage() {
  return (
    <HyperlocalLanding
      path='/craig-ranch-as-is-home-sale'
      schemaId='as-is-sale-schema'
      serviceType='AsIsSale'
      h1='Sell Your Craig Ranch Home As-Is'
      intro='When repairs, estate timelines, or a firm close date drive the sale, Craig Ranch as-is marketing still needs local comps and honest condition language. Dr. Jan Duffy builds that plan from Suite 103.'
      directAnswer={{
        question: 'How do I sell a Craig Ranch home as-is without leaving money on the table?',
        answer:
          'Price to condition using Craig Ranch comps, disclose known issues, and market to buyers who can close without a long repair list. Compare cash speed against financed offers on net proceeds—not headline price alone. Call (702) 820-5408.',
        bullets: [
          'Condition-adjusted comps beat portal AVMs for as-is launches',
          'Buyers may still inspect; as-is limits open-ended repair demands',
          'Pair timeline needs with HOA docs so closing does not stall',
        ],
      }}
      sections={[
        {
          heading: 'When as-is makes sense in Craig Ranch',
          body: 'As-is fits deferred maintenance, inherited property, or a move date that cannot wait on a full remodel. We still launch with strong photos and clear feature copy so serious buyers show up in week one.',
          bullets: [
            'Estate or relocation timelines that need a firm close',
            'Homes where repair credits would erase remodel ROI',
            'Sellers who prefer certainty over maximum cosmetic prep',
          ],
        },
        {
          heading: 'Cash vs financed offers—net, not noise',
          body: 'A lower cash number can win if appraisal risk or repair scope threatens a financed deal. We model fees, credits, and close dates so you choose on net proceeds and certainty inside Craig Ranch.',
        },
        {
          heading: 'Still get a Craig Ranch valuation first',
          body: 'As-is is a pricing strategy, not a guess. Start with an address-level range, then adjust for roof, HVAC, flooring, and any HOA architectural items a buyer will flag.',
        },
      ]}
      faqs={AS_IS_SALE_FAQS}
      primaryCta={{ href: '/home-valuation-craig-ranch', label: 'Get an As-Is Valuation Range' }}
      secondaryCta={{ href: '/sell-craig-ranch', label: 'Full Seller Guide' }}
      howTo={{
        name: 'How to sell a Craig Ranch home as-is',
        description:
          'Steps to launch an as-is Craig Ranch listing with clear pricing and timeline control.',
        steps: [
          {
            name: 'Document condition',
            text: 'List known repairs, gather invoices, and note items a buyer will see on walkthrough.',
          },
          {
            name: 'Price with local comps',
            text: 'Pull Craig Ranch sales in the same size band and adjust for condition—not the highest portal estimate.',
          },
          {
            name: 'Launch with honest marketing',
            text: 'Use clear photos and disclosure language so qualified buyers self-select early.',
          },
          {
            name: 'Compare offers on net and certainty',
            text: 'Weigh cash speed, financed appraisal risk, and credits before you accept.',
          },
          {
            name: 'Close on a fixed timeline',
            text: 'Coordinate HOA docs, escrow, and possession so your move date stays intact.',
          },
        ],
      }}
    />
  );
}
