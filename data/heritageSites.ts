export interface HeritageSite {
  id: string
  name: string
  place: string
  tag: string
  img: string
  width: number
  height: number
  alt: string
  desc: string
  story: string
  bestTime: string
  highlights: string[]
}

export const heritageSites: HeritageSite[] = [
  {
    id: 'hundred-islands',
    name: 'Hundred Islands',
    place: 'Alaminos City',
    tag: 'Nature + Heritage',
    img: 'images/hundred-islands.jpg',
    width: 776,
    height: 330,
    alt: 'Aerial view of the lush green islets and turquoise waters of Hundred Islands National Park in Alaminos City, Pangasinan',
    desc: 'A breathtaking group of 124 islands and islets known for clear waters, scenic views, and memorable island adventures.',
    story:
      'Spanning the Lingayen Gulf, Hundred Islands National Park is the Philippines’ first national park. Visitors explore Governor’s Island, Quezon Island, and Marcos Island for snorkeling, kayaking, cliff jumping, and panoramic coastal views.',
    bestTime: 'November to May (calm seas and bright skies)',
    highlights: [
      '124 limestone islands at low tide',
      'Governor’s Island panoramic view deck',
      'Protected marine sanctuaries for snorkeling',
    ],
  },
  {
    id: 'bolinao-lighthouse',
    name: 'Bolinao Lighthouse',
    place: 'Bolinao, Pangasinan',
    tag: 'Landmark',
    img: 'images/bolinao-lighthouse.jpg',
    width: 768,
    height: 329,
    alt: 'Cape Bolinao Lighthouse standing atop Punta Piedra Point overlooking a glowing coastal sunset in Bolinao, Pangasinan',
    desc: 'A historic coastal landmark and a favorite viewpoint for visitors discovering the western side of Pangasinan.',
    story:
      'Built in 1905 atop Punta Piedra Point, Cape Bolinao Lighthouse rises 351 feet above sea level and has guided mariners along the West Philippine Sea for over a century. Its white tower overlooks Patar Beach and dramatic limestone cliffs.',
    bestTime: 'Late afternoon for golden sunset views',
    highlights: [
      'Historic 1905 maritime beacon',
      'Sweeping views of Patar’s golden coastline',
      'Iconic heritage photography spot in Western Pangasinan',
    ],
  },
  {
    id: 'balungao-hot-spring',
    name: 'Balungao Hot Spring',
    place: 'Balungao, Pangasinan',
    tag: 'Wellness + Nature',
    img: 'images/balungao-hot-spring.jpg',
    width: 756,
    height: 329,
    alt: 'Natural warm mineral spring waters flowing over smooth river stones surrounded by lush greenery in Balungao, Pangasinan',
    desc: 'A relaxing natural destination where warm spring water and green surroundings create a calm escape.',
    story:
      'Nestled at the foot of Mount Balungao, the Balungao Hilltop Adventure and Hot Spring Resort blends soothing natural geothermal pools with mountain trails and zip-line views across eastern Pangasinan.',
    bestTime: 'Early morning or cool weekday afternoons',
    highlights: [
      'Naturally heated mineral-rich spring pools',
      'Lush Mount Balungao forest backdrop',
      'Family-friendly eco-tourism and hilltop trails',
    ],
  },
]
