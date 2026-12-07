import HyperlocalLanding from '@/components/sections/hyperlocal-landing';
import { COMMUTE_FAQS } from '@/lib/hyperlocal-faqs';
import { generateMetadata as genMetadata } from '@/lib/metadata';

export const revalidate = 604800;

export const metadata = genMetadata({
  title: 'Craig Ranch Commute Guide | Nellis AFB, I-15 & Strip Routes',
  description:
    'Craig Ranch commute context for Nellis AFB, I-15, the 215 Beltway, and major North Las Vegas arterials. Plan tours with Dr. Jan Duffy. Call (702) 820-5408.',
  keywords:
    'Craig Ranch commute, Nellis AFB drive time, Craig Ranch I-15, North Las Vegas commute realtor',
  path: '/craig-ranch-commute-guide',
});

export default function CraigRanchCommuteGuidePage() {
  return (
    <HyperlocalLanding
      path='/craig-ranch-commute-guide'
      schemaId='commute-guide-schema'
      serviceType='RelocationConsulting'
      h1='Craig Ranch Commute Guide'
      intro='Buyers choose Craig Ranch streets partly by drive time to work, Nellis AFB gates, and daily errands. This guide turns commute into an objective tour filter—not a slogan.'
      directAnswer={{
        question: 'How should I plan a Craig Ranch commute before I buy?',
        answer:
          'Map your workplace or gate, test rush-hour windows, and shortlist Craig Ranch streets by drive minutes plus square footage and payment. Off-peak trips toward Nellis AFB from central North Las Vegas points are often near 15 minutes; rush hour can add 25–50%. Call (702) 820-5408 to build a street-level tour plan.',
        bullets: [
          'Use I-15, the 215 Beltway, Craig Road, and Decatur as primary corridors',
          'Verify school assignment separately from commute minutes',
          'Pair commute filters with HOA dues and park access',
        ],
      }}
      sections={[
        {
          heading: 'Nellis AFB and military report times',
          body: 'PCS buyers should test the exact gate and report hour from candidate Craig Ranch streets. We coordinate showings around temporary lodging and leave days so you are not guessing traffic on move-in week.',
          bullets: [
            'Confirm gate access rules for your unit',
            'Build a buffer for peak traffic and training days',
            'See the Nellis AFB relocation guide for VA-aware offer steps',
          ],
        },
        {
          heading: 'Strip corridor, Downtown, and job centers',
          body: 'Strip and Downtown trips usually lean on I-15 with variable congestion. We treat minutes as a range by departure time, then compare homes that keep your payment and bed count intact.',
        },
        {
          heading: 'Daily errands near Craig Ranch',
          body: 'Craig Road retail, groceries, and the 170-acre regional park shape weeknight routines. Tour plans note drive times to those anchors so lifestyle fit is measurable.',
        },
      ]}
      faqs={COMMUTE_FAQS}
      primaryCta={{ href: '/buy-craig-ranch-homes', label: 'Start a Buyer Search' }}
      secondaryCta={{
        href: '/nellis-afb-relocation-craig-ranch',
        label: 'Nellis AFB Relocation',
      }}
      howTo={{
        name: 'How to use commute filters when buying in Craig Ranch',
        description:
          'Turn drive time into a Craig Ranch shortlist without ignoring price and square footage.',
        steps: [
          {
            name: 'Name your destination',
            text: 'Pin workplace, gate, or school campus and note arrival deadlines.',
          },
          {
            name: 'Test peak and off-peak',
            text: 'Drive or map both windows from two or three Craig Ranch streets under consideration.',
          },
          {
            name: 'Set a minutes budget',
            text: 'Decide your maximum commute and keep payment and bed count as hard filters.',
          },
          {
            name: 'Tour with a stopwatch mindset',
            text: 'We note actual leave times and HOA/parking constraints on each showing.',
          },
          {
            name: 'Offer with eyes open',
            text: 'Choose the home that clears commute, comps, and inspection—not just the lowest list price.',
          },
        ],
      }}
    />
  );
}
