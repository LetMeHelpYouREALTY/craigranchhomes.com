/**
 * Page-unique Craig Ranch context blocks.
 * Prefer these over shared longform dumps so URLs do not cannibalize each other.
 * Keep language Fair Housing–safe: property features, commute times, named campuses,
 * square footage, and HOA logistics—never protected-class proxies.
 */

export type PageContextBlock = {
  heading: string;
  paragraphs: ReadonlyArray<string>;
};

export const SELLER_CONTEXT: PageContextBlock = {
  heading: 'Craig Ranch seller context that changes your launch plan',
  paragraphs: [
    'Craig Ranch sellers compete against other Craig Ranch listings and against nearby North Las Vegas inventory buyers will tour the same weekend. Winning that comparison means clear pricing, strong photos, and a feature story tied to the 170-acre regional park, trail access, and floor-plan size—not a generic Las Vegas listing.',
    'In the August 2026 snapshot, Craig Ranch homes averaged about 46 days on market with a median sale near $415,000. Those figures are a dated lens, not a live CMA. Your launch price should track recent comps in the same pocket, active competition, and condition—not the highest online estimate.',
    'The first 7–14 days after listing usually bring the most serious Craig Ranch showings. We prep disclosures, HOA packages when applicable, and showing access so qualified buyers can act before momentum fades.',
  ],
};

export const VALUATION_CONTEXT: PageContextBlock = {
  heading: 'How a Craig Ranch valuation differs from a portal estimate',
  paragraphs: [
    'Portal AVMs blend broad North Las Vegas data. A Craig Ranch valuation weights sold comps by square footage band, upgrades, lot, and distance to Craig Ranch Regional Park so the range matches what buyers actually pay.',
    'We separate hard features (beds, baths, garage, remodel scope) from presentation (light, layout flow, photos). In Craig Ranch, presentation often moves the final number because most buyers shortlist online before they tour.',
    'Ask for a current address-level range before you list or offer. Snapshot medians help orientation; they do not replace comps for Suite 103 strategy calls.',
  ],
};

export const REALTOR_CONTEXT: PageContextBlock = {
  heading: 'Why a Craig Ranch–focused REALTOR® changes outcomes',
  paragraphs: [
    'City-wide Las Vegas search spreads attention across Summerlin, Henderson, and the Strip. This site concentrates on Craig Ranch streets, ZIP 89031 inventory, and the Lone Mountain office so buyer and seller advice stays community-specific.',
    'Dr. Jan Duffy pairs RealScout alerts, hyperlocal comps, and HOA due diligence so you are not improvising against portal averages. License S.0197614.LLC · Berkshire Hathaway HomeServices Nevada.',
    'Core Craig Ranch services cover buyer representation, listing strategy, valuations, new construction, Nellis AFB PCS timing, first-time buyers, and investor underwriting—each with its own guide on this site.',
  ],
};

export const HOA_CONTEXT: PageContextBlock = {
  heading:
    'Craig Ranch community association due diligence that belongs in every offer',
  paragraphs: [
    'Not every Craig Ranch address shares the same community association rules. Before you buy or list, we confirm whether an HOA / CIC applies, what dues cover, and which documents belong in the resale package.',
    'Buyers should review CC&Rs, architectural guidelines, rental restrictions, and fees that affect monthly payment. Sellers should gather the package early so launch timing does not stall on document delays.',
    'Association findings feed offer terms: repair credits, rental plans for investors, and timelines for architectural approval if exterior work is planned after closing.',
  ],
};

export const PARK_CONTEXT: PageContextBlock = {
  heading: 'Craig Ranch Regional Park as a listing and tour filter',
  paragraphs: [
    'Craig Ranch Regional Park is a City of North Las Vegas public park of about 170 acres (628 W. Craig Road), with trails, sports fields, an amphitheater, a large skate park, dog parks, and community gardens. It is a city amenity—not automatically a private HOA amenity for every parcel.',
    'Buyers often ask drive time from a specific street to park entrances—not just “near the park” marketing copy. When we tour Craig Ranch homes, we note trail access and how outdoor space on the lot complements the regional park.',
    'Lifestyle fit is about routine: weekend sports, evening walks, and commute patterns. We translate those into objective search filters and MLS notes without protected-class assumptions. Confirm current park hours and rules on the city park page before you rely on them in an offer narrative.',
  ],
};

export const SCHOOLS_CONTEXT: PageContextBlock = {
  heading: 'Named campuses serving Craig Ranch—verify by address',
  paragraphs: [
    'Many Craig Ranch addresses reference Eva G. Simmons Elementary, Clifford O. Pete Findlay Middle School, and Mojave High School. Boundaries can change by street, so we confirm assignment on each MLS listing before you write an offer.',
    'School-proximity landings on this site help you map drive times and inventory near a named campus. They are logistics tools, not rankings or quality claims.',
    'Pair school logistics with HOA rules, park access, and payment targets so the Craig Ranch shortlist matches your day-to-day pattern.',
  ],
};

export const MARKET_REPORT_CONTEXT: PageContextBlock = {
  heading: 'How to read the Craig Ranch market report',
  paragraphs: [
    'Use the market report for trend direction: inventory, days on market, and price bands inside Craig Ranch. Use a live CMA for the address you want to buy or sell.',
    'Market-data and market-insights pages support the same community with different jobs—snapshot charts versus commentary. Cross-link them so search engines see a clear hierarchy.',
    'When inventory rises, buyers gain leverage on repairs and credits. When well-priced Craig Ranch homes move fast, sellers win with launch quality in week one.',
  ],
};

export const NEW_CONSTRUCTION_CONTEXT: PageContextBlock = {
  heading: 'New construction near Craig Ranch vs. resale inventory',
  paragraphs: [
    'Buyers comparing new builds to Craig Ranch resale should weigh incentives, lot premiums, completion dates, and HOA start-up fees against move-in-ready square footage and established landscaping.',
    'Century Communities announced its Craig Ranch masterplan launch in 2020 with multiple collections and plans (historical fact, not a promise of current lot availability). Confirm today’s builder inventory, incentives, and buyer-rep terms before any model-home visit.',
    'We line up resale comps beside new-construction pricing so you can see the real tradeoff—not a brochure claim. Floor-plan size bands on this site are approximate and must be verified per address.',
  ],
};
