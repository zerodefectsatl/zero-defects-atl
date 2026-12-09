// City landing page data. Each entry gets a unique page at
// /service-areas/<slug>, plus city × service pages at
// /ceramic-coating/<slug> and /paint-protection-film/<slug>. Every field is
// written per city so the pages read as genuinely distinct (not thin /
// duplicate doorway pages).

export const CITIES = [
  {
    slug: 'buford',
    name: 'Buford',
    county: 'Gwinnett County',
    drive: 'about 20 minutes from our Braselton studio',
    lead:
      'Ceramic coating, paint protection film, and paint correction for Buford, GA drivers. From daily drivers around the Mall of Georgia to weekend cars headed to Lake Lanier, we protect the finishes Buford owners care about — with CCI-certified coatings and XPEL-authorized PPF.',
    local:
      'Buford sits a short drive up I-85/I-985 from our Braselton shop, so dropping the car off for a multi-day coating or full PPF wrap is easy. Lake days, summer heat, and highway miles are exactly what ceramic and film are built to handle.',
    coating:
      'Buford cars see a little of everything — I-85 and I-985 commuting, Mall of Georgia parking lots, and lake-day pollen and water spots. A CCI coating makes all of that wash off easier and keeps the gloss from fading in the Georgia sun. Drop the car in Braselton, about 20 minutes up the road, and pick it up coated two days later.',
    ppf:
      'Highway miles on I-85 and I-985 mean gravel trucks and rock chips — the exact problem XPEL film solves. Buford clients most often start with a Full Front End (one day in our shop) and add a CCI coating over the film for easy washing.',
  },
  {
    slug: 'cumming',
    name: 'Cumming',
    county: 'Forsyth County',
    drive: 'roughly 30–35 minutes via GA-400 and I-985',
    lead:
      'Ceramic coating, PPF, and paint correction for Cumming and Forsyth County, GA. Whether it is a new build from The Collection at Forsyth or an exotic you baby on the weekends, we lock in the gloss and shield the paint before the GA sun and road debris get to it.',
    local:
      'We see a lot of Cumming clients running both a CCI ceramic coating and XPEL film — the combination that handles GA-400 commuting and Lake Lanier weekends without the swirl marks and rock chips.',
    coating:
      'Forsyth County owners tend to keep their cars a long time, which is where CCI Revolution (6+ years) earns its keep. Every coating starts with paint correction in our Braselton shop, so you are sealing in gloss — not dealer-wash swirls. Plan on a minimum of two days; the drive from Cumming is about 30–35 minutes.',
    ppf:
      'GA-400 traffic throws a lot of debris. A Full Front End or Track Pack of XPEL film keeps the hood, bumper and mirrors chip-free, and the self-healing top coat erases light swirls with heat. Cumming clients with exotics and new builds often go Full Car, gloss or Stealth matte.',
  },
  {
    slug: 'gainesville',
    name: 'Gainesville',
    county: 'Hall County',
    drive: 'about 20 minutes from Braselton',
    lead:
      'Ceramic coating, paint protection film, and paint correction for Gainesville and Hall County, GA. From lake-bound trucks and SUVs to garage-kept performance cars, we correct the paint first and protect it properly — no shortcuts, every install.',
    local:
      'Gainesville sits right on Lake Lanier, and lake life is hard on paint: UV, water spots, and bug etching all add up. Ceramic coating makes washing effortless and PPF stops the chips before they start.',
    coating:
      'Lake Lanier means trucks and SUVs that tow, launch, and park in the sun all summer. A CCI coating resists water spotting and UV fade and makes bug and pollen removal a rinse instead of a scrub. CCI Pro starts at $1,000 for owners who want real protection without the flagship price.',
    ppf:
      'Hall County back roads and I-985 are rough on front ends. XPEL film on the bumper, hood and mirrors stops chips before they start, and a Track Pack adds the A-pillars, leading edge of the roof and the rocker panels that lake-road gravel finds first.',
  },
  {
    slug: 'flowery-branch',
    name: 'Flowery Branch',
    county: 'Hall County',
    drive: 'about 15 minutes from our Braselton studio',
    lead:
      'Ceramic coating, PPF, and paint correction for Flowery Branch, GA. One of our closest neighbors on Lake Lanier — we keep Flowery Branch finishes glossy, hydrophobic, and protected from the lake-and-highway miles they actually see.',
    local:
      'Being just up I-985, Flowery Branch drop-offs are simple, and the lake-adjacent driving here is the perfect case for hydrophobic ceramic and self-healing film.',
    coating:
      'At about 15 minutes away, Flowery Branch is one of the easiest drop-offs we have. A CCI coating keeps lake-side water spots and pollen from bonding to the paint, and it makes the weekly wash quick. Every package is done inside our shop over a minimum of two days.',
    ppf:
      'I-985 commuting is the classic case for paint protection film. A Full Front End takes one full day in our shop and covers the bumper, full hood, fenders and mirrors — the panels that take nearly every rock chip.',
  },
  {
    slug: 'hoschton',
    name: 'Hoschton',
    county: 'Jackson County',
    drive: 'just minutes from our Braselton studio',
    lead:
      'Ceramic coating, paint protection film, and paint correction for Hoschton, GA — practically next door to our Braselton shop. Local drivers get the same CCI-certified coatings and XPEL-authorized PPF, with the easiest drop-off in the area.',
    local:
      'Hoschton and Braselton share a backyard, so Hoschton clients get the quickest turnaround and the easiest consultations — bring the car by or send photos for a written quote.',
    coating:
      'Hoschton is minutes from our door, so it is easy to swing by, look at finished cars in the shop, and talk through which CCI package fits — Pro from $1,000, Advance from $1,500 or Revolution from $2,000. Every one is installed in our shop, never in a driveway.',
    ppf:
      'New-construction neighborhoods mean fresh gravel and construction traffic on the roads around Hoschton. XPEL film on the front end is the simplest way to keep a new car looking new — and it is backed by a 10-year warranty.',
  },
  {
    slug: 'jefferson',
    name: 'Jefferson',
    county: 'Jackson County',
    drive: 'about 15–20 minutes up GA-53 and I-85',
    lead:
      'Ceramic coating, paint protection film, and paint correction for Jefferson and Jackson County, GA. Trucks, family SUVs and weekend cars all get the same treatment: paint corrected first, then protected properly inside our Braselton shop.',
    local:
      'Jefferson is a straight shot down to Braselton, which makes a two-day coating or a one-day Full Front End an easy drop-off. Rural roads, farm dust and summer sun are a big part of why Jackson County owners protect their paint.',
    coating:
      'Country-road dust, red clay and long summers are hard on paint. A CCI coating makes clay and grime release with a rinse and adds UV protection so the finish does not fade. Trucks are welcome — we quote by vehicle size, small, medium or large.',
    ppf:
      'Gravel shoulders and I-85 miles add up fast. XPEL film on the front end or a Track Pack that also covers the rockers keeps chips off the panels that see the most debris. Matte Stealth film is available for owners who want a satin look.',
  },
  {
    slug: 'suwanee',
    name: 'Suwanee',
    county: 'Gwinnett County',
    drive: 'about 25 minutes up I-85',
    lead:
      'Ceramic coating, paint protection film, and paint correction for Suwanee, GA. For Gwinnett commuters and weekend-car owners who want shop-quality work — CCI-certified coatings and XPEL-authorized film — without driving into Atlanta.',
    local:
      'Suwanee is about 25 minutes up I-85 from our Braselton shop, usually against traffic. Drop off in the morning for a one-day Full Front End, or leave the car with us for a multi-day coating.',
    coating:
      'Daily I-85 commuting and parking-lot sun are what wear a finish down. A CCI coating keeps the gloss, makes the paint easier to wash, and resists the swirl marks that automatic washes leave behind. Packages start at $1,000 and take a minimum of two days in our shop.',
    ppf:
      'Rush-hour I-85 is a rock-chip machine. XPEL film on the front end protects the hood, bumper, fenders and mirrors, and the self-healing top coat takes care of light scratches with heat. Full Front End starts at $2,000.',
  },
  {
    slug: 'sugar-hill',
    name: 'Sugar Hill',
    county: 'Gwinnett County',
    drive: 'about 25 minutes via I-985 and I-85',
    lead:
      'Ceramic coating, paint protection film, and paint correction for Sugar Hill, GA. From lake-weekend trucks to garage-kept sports cars, we correct the paint and protect it inside our Braselton shop.',
    local:
      'Sugar Hill sits between Buford and Lake Lanier, about 25 minutes from our Braselton shop. Lake-adjacent driving and Georgia summers make hydrophobic ceramic and self-healing film a smart pairing.',
    coating:
      'Lanier weekends bring water spots, pollen and UV. A CCI coating keeps all three from bonding to the paint and makes the post-lake rinse quick. CCI Advance (3–5 years) is the sweet spot for most Sugar Hill daily drivers; Revolution covers 6+ years.',
    ppf:
      'Between I-985, GA-20 and lake roads, front ends take a beating. XPEL film stops chips on the hood and bumper, and a Track Pack adds the A-pillars, front of the roof and rocker panels. A Full Car wrap is available in gloss or Stealth matte.',
  },
]

export function getCity(slug) {
  return CITIES.find((c) => c.slug === slug)
}
