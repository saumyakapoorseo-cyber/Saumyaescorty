export type Profile = {
  slug: string;
  name: string;
  area: string;
  age: number;
  languages: string[];
  image: string;
  Height: number;
  Availability: string;
  BreastSize: string;
  DressSize: string;
  Nationality: string;
  City: string;
  Rates: { Duration: string; Incall: string; Outcall: string }[];
  Phone: string;
  WhatsApp: string;
  ContactDemo: boolean;
};
export type Category = {
  slug: string;
  title: string;
  image: string;
};
export const categories: Category[] = [
  { slug: "anal-escorts", title: "Anal Escorts", image: "/image/categories/anal;-escorts.jpg" },
  { slug: "aunty-escorts", title: "Aunty Escorts", image: "/image/categories/aunty-escorts.jpg" },
  { slug: "cheap-escorts", title: "Cheap Escorts", image: "/image/categories/sex-workers.jpg" },
  { slug: "college-girls", title: "College Girls", image: "/image/categories/college-girls.jpg" },
  { slug: "dating-girls", title: "Dating Girls", image: "/image/categories/dating-girls.jpg" },
  { slug: "hotchicks", title: "Hot Chicks", image: "/image/categories/hotchicks.jpg" },
  { slug: "new-escorts", title: "New Profiles", image: "/image/categories/new-escorts.jpg" },
  { slug: "sex-workers", title: "Independent Escorts", image: "/image/categories/sex-workers.jpg" },
  { slug: "vip-model", title: "VIP Models", image: "/image/categories/vip-model.jpg" },
];
const locationEntries = [
  {
    slug: "banaswadi",
    title: "Banaswadi",
    summary: "Banaswadi is a north-eastern Bengaluru neighbourhood whose location page helps organize browsing around this part of the city. The area is experienced through residential streets, everyday shops and connections toward nearby eastern and northern neighbourhoods. In this directory, the Banaswadi page is a practical starting point for visitors who want to filter entries by area rather than scan the complete listing index. It links to profile examples associated with Banaswadi when available and provides a route back to the full locations list. Use the neighbourhood name as an orientation label, not as a guarantee about a precise boundary: local usage can vary by street and map. Verify current travel, access and amenities through appropriate local sources. This description is general guide copy.",
  },
  {
    slug: "brigade-road",
    title: "Brigade Road",
    summary: "Brigade Road is a central Bengaluru corridor commonly associated with retail, food and city-centre activity. Its location page is useful for browsing the central area of the directory, especially alongside the MG Road and Shivajinagar pages. The surrounding streets include a mix of commercial frontages, workplaces and places to stop, while traffic and footfall can vary by block, time and season. On this site, the Brigade Road page organizes profile examples under one familiar area name; it is not a verified list of businesses, services or current openings. Use this page as a navigation guide and return to Locations to compare other parts of Bengaluru. For current transport, accessibility or opening details, check local sources before making plans.",
  },
  {
    slug: "btm",
    title: "BTM Layout",
    summary: "BTM Layout, often shortened to BTM, is a south Bengaluru area with residential streets, local shopping and commercial activity. The name is commonly expanded as Byrasandra, Tavarekere and Madiwala, although people may use BTM to refer to different nearby blocks in everyday directions. This page gives the directory a clear area-based entry point: visitors can browse profile examples associated with BTM Layout, then move to neighbouring pages such as JP Nagar, HSR Layout or Jayanagar. The site uses the label for navigation and does not provide verified local services or live availability. For a real visit, confirm the precise address, route and current access details, since boundaries and traffic conditions can change across the area.",
  },
  {
    slug: "electronic-city",
    title: "Electronic City",
    summary: "Electronic City is a large employment and residential area in southern Bengaluru, widely associated with technology campuses and business parks. The locality is commonly discussed in phases, and the distance between destinations can make exact addresses important when planning a trip. This directory page groups sample profile entries under the Electronic City area label and links them with the wider Bengaluru location index. It can help visitors understand how the site's neighbourhood navigation is organized, but it is not a current business directory, transport guide or statement of service availability. Check live traffic, public transport information and building access with current local sources before travelling. Local conditions can differ between individual campuses, roads and residential sections.",
  },
  {
    slug: "hebbal",
    title: "Hebbal",
    summary: "Hebbal is a northern Bengaluru locality recognized by many residents as an important road junction and an area around Hebbal Lake. Its position makes the neighbourhood a useful reference point when comparing north Bengaluru with central and eastern parts of the city. The location page organizes profile examples assigned to Hebbal and connects them with other neighbourhood pages in this directory. It is designed for browsing, not for providing live route planning, verified businesses or current transport schedules. Roads around major junctions can be busy, and travel times vary by destination and time of day. Confirm directions and access information before travelling, and use the exact street or building name when navigating to a specific place.",
  },
  {
    slug: "hsr-layout",
    title: "HSR Layout",
    summary: "HSR Layout is a south-eastern Bengaluru neighbourhood laid out in sectors, with a mix of residential streets, shops, offices and dining options. Its position between several active parts of the city makes it a familiar area name in local searches and everyday directions. This page lets visitors browse directory examples associated with HSR Layout and compare them with nearby location pages such as BTM Layout, Koramangala and Electronic City. The site's area label is intended to make navigation simple; it should not be treated as a precise map boundary or a live listing of local businesses. For visits, verify the sector, street and current travel details, since routes and conditions vary across the neighbourhood.",
  },
  {
    slug: "indiranagar",
    title: "Indiranagar",
    summary: "Indiranagar is an eastern Bengaluru neighbourhood known for a blend of residential blocks and busy commercial streets. Areas around 100 Feet Road and nearby shopping and dining corridors give it a visible public-facing side, while quieter lanes serve everyday residential needs. This location page helps visitors filter the directory by Indiranagar and explore how the neighbourhood pages connect to sample profile layouts. The page is part of a navigation demonstration, not a verified guide to businesses, events or current openings. The character of the area can change from one street to the next, so check exact addresses and up-to-date transport or accessibility details with local sources before making plans.",
  },
  {
    slug: "jayanagar",
    title: "Jayanagar",
    summary: "Jayanagar is a southern Bengaluru neighbourhood with a long-established residential identity and commercial activity around its market streets and main roads. The area is organized into blocks, which makes the exact block or cross street useful when describing a destination. This page gives Jayanagar its own entry in the site's location directory and groups any assigned profile examples under one neighbourhood label. Visitors can compare it with nearby southern area pages such as JP Nagar and BTM Layout or return to the complete index. These details are general orientation copy, not real-time local reporting. Confirm addresses, opening information and routes independently, as amenities and traffic conditions can differ across Jayanagar's blocks.",
  },
  {
    slug: "jp-nagar",
    title: "JP Nagar",
    summary: "JP Nagar is a broad residential and commercial neighbourhood in southern Bengaluru, with multiple phases and distinct local pockets. Its scale means that two places described as being in JP Nagar may still be separated by a meaningful journey, so a phase, road or landmark can help with orientation. The directory's JP Nagar page groups sample entries by area and provides links back to the full Bengaluru locations index. It is intended to show how neighbourhood-based browsing works rather than provide a verified local directory. Compare this page with Jayanagar, BTM Layout and other southern neighbourhoods, then check current directions and access information before travelling. Local services, transport options and conditions should always be confirmed independently.",
  },
  {
    slug: "koramanagala",
    title: "Koramangala",
    summary: "Koramangala is a south-eastern Bengaluru neighbourhood with residential blocks, offices, shops and a large range of places to eat and meet. Its numbered blocks and busy commercial streets are often used as reference points, although a destination's exact location still matters. This page helps visitors browse sample directory entries associated with Koramangala and compare them with HSR Layout, BTM Layout and Indiranagar. The content is designed to explain the site's location structure, not to verify businesses, services or current availability. Use the full address when planning a visit and confirm live routes, operating hours and accessibility with current sources, since local conditions and individual venue details can change.",
  },
  {
    slug: "kr-puram",
    title: "KR Puram",
    summary: "KR Puram, also written as Krishnarajapuram, is an eastern Bengaluru locality and an important reference point on the city's eastern side. The area includes residential and commercial sections and is associated with major road and rail connections. This page provides a neighbourhood-based way to browse sample entries and connect KR Puram with other eastern location pages, including Whitefield and Marathahalli. Because the locality covers more than one pocket, an exact street or building address is more useful than the area name alone for navigation. The site does not provide live transport or business information. Check current routes, access conditions and local details independently before setting out.",
  },
  {
    slug: "majestic",
    title: "Majestic",
    summary: "Majestic is a central Bengaluru district closely associated with the Kempegowda Bus Station and Bengaluru City railway station. The area functions as a major transit and commercial point, so visitors may encounter busy roads, passenger movement and many nearby destinations within a compact urban setting. This location page gives Majestic a place in the directory's Bengaluru index and groups sample profile entries by the area label. It is intended for browsing the site's information architecture, not for trip planning or verifying services. If travelling through Majestic, check current station, platform and bus information with the relevant transport operator, and use a precise destination address to distinguish nearby streets and facilities.",
  },
  {
    slug: "malleshwaram",
    title: "Malleshwaram",
    summary: "Malleshwaram is a north-western Bengaluru neighbourhood with established residential streets and active shopping and market areas. Its main roads and cross streets are familiar local reference points, while smaller lanes give the area a more residential feel. This location page helps visitors explore sample directory entries associated with Malleshwaram and compare the area with Yeshwantpur, Hebbal and central Bengaluru. The description provides general orientation rather than a complete local guide or endorsement of nearby businesses. For a visit, confirm the specific cross street or address and check current travel and accessibility details. As with other city neighbourhoods, the atmosphere and facilities can vary between busy commercial roads and quieter residential blocks.",
  },
  {
    slug: "marathahalli",
    title: "Marathahalli",
    summary: "Marathahalli is an eastern Bengaluru neighbourhood along a busy corridor linking several residential and employment areas. It is associated with commercial offices, apartment communities, shops and road connections toward Whitefield and the Outer Ring Road. This directory page groups sample entries assigned to Marathahalli and gives visitors another route through the city's location index. Because the area sits beside major roads, traffic and journey times can vary considerably, and nearby destinations may use different local names. Treat this as a general neighbourhood introduction rather than live travel advice or a verified business listing. Check current routes, exact addresses and accessibility information before planning a visit.",
  },
  {
    slug: "mg-road",
    title: "MG Road",
    summary: "Mahatma Gandhi Road, usually called MG Road, is a central Bengaluru street and commercial corridor. Its surrounding area includes offices, shops, hotels and other city-centre destinations, with Brigade Road and Church Street among the nearby reference points. The MG Road page in this directory organizes sample entries under a recognizable central location and helps visitors move between related neighbourhood pages. It does not confirm the status or availability of any business, venue or service. For a real journey, check current transport information and confirm the exact address, because nearby streets can have different access arrangements and traffic patterns. Use the page as a browsing aid within the wider Bengaluru location index.",
  },
  {
    slug: "rr-nagar",
    title: "RR Nagar",
    summary: "Rajarajeshwari Nagar, often shortened to RR Nagar, is a south-western Bengaluru neighbourhood with residential areas, local commercial streets and community destinations. The name is also associated with the wider Rajarajeshwari Nagar area, so checking the exact locality and address helps distinguish nearby places. This page groups sample directory examples under RR Nagar and connects them to other western and southern Bengaluru pages. The description is intended to orient visitors within the website, not to verify local services or provide current route details. Check directions, opening information and access with up-to-date local sources before travelling. Street conditions and the mix of facilities can vary across the wider neighbourhood.",
  },
  {
    slug: "shivajinagar",
    title: "Shivajinagar",
    summary: "Shivajinagar is a central-northern Bengaluru neighbourhood with busy commercial streets, local markets and significant everyday movement. It sits within reach of several central city areas, making it a useful location label when browsing nearby destinations. This page organizes sample directory entries associated with Shivajinagar and links the area to the rest of the Bengaluru neighbourhood index. It is not a verified catalogue of businesses, services or current openings. The area can be busy, and conditions differ between main roads and smaller streets, so use an exact address when navigating. Confirm current travel, accessibility and operating details through appropriate local sources before relying on them for a visit.",
  },
  {
    slug: "vijayanagar",
    title: "Vijayanagar",
    summary: "Vijayanagar is a western Bengaluru neighbourhood with residential layouts, local shopping streets and community facilities. Its name is used across a broad urban area, so a phase, main road or nearby landmark can help clarify a destination. This page gives visitors a way to browse sample profile entries associated with Vijayanagar and compare the area with RR Nagar, Malleshwaram and central Bengaluru. The directory uses neighbourhood names to make its pages easier to navigate; it does not certify local businesses or represent live availability. For travel or local planning, confirm the exact address and check current route and access information. The feel of the neighbourhood varies from commercial corridors to quieter residential streets.",
  },
  {
    slug: "whitefield",
    title: "Whitefield",
    summary: "Whitefield is an eastern Bengaluru area associated with technology workplaces, residential communities, shopping and other commercial activity. Its wide footprint includes several distinct pockets, so the exact road, campus or neighbourhood name matters when planning a journey. This location page groups sample directory entries under Whitefield and offers a route to compare other eastern pages such as KR Puram and Marathahalli. It is an introduction to the website's location browsing, not a live list of businesses, transport options or verified services. Check current routes, operating details and the precise destination before travelling, since development and access conditions can vary between Whitefield's different areas.",
  },
  {
    slug: "yeshwantpur",
    title: "Yeshwantpur",
    summary: "Yeshwantpur is a north-western Bengaluru locality known as a significant rail and commercial area. The railway station and nearby market and employment activity make it a recognizable point for people moving through this part of the city. This directory page collects sample entries associated with Yeshwantpur and connects them with other northern and western neighbourhood pages. The location name is useful for browsing, but a precise street or destination is important for real navigation. This is general orientation copy, not a current transport guide or verified local listing. Check station information, routes, access and local operating details with up-to-date sources before travelling, as schedules and conditions may change.",
  },
];
export const locations = locationEntries.map((location) => ({
  ...location,
  image: "/image/locations/" + location.slug + ".jpg",
}));
export function locationSlugForArea(area: string) {
  const slug = area.toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  if (slug === "btm-layout") return "btm";
  if (slug === "koramangala") return "koramanagala";
  return slug;
}
const profileEntries: Omit<Profile, "image">[] = [
  {
    "slug": "aadhya",
    "name": "Aadhya Sharma",
    "area": "Indiranagar",
    "age": 24,
    "languages": [
      "English",
      "Hindi",
      "Kannada"
    ],
    "Height": 165,
    "Availability": "Available",
    "BreastSize": "34B",
    "DressSize": "M",
    "Nationality": "Indian",
    "City": "Bangalore",
    "Rates": [
      {
        "Duration": "1 Hour",
        "Incall": "₹5,000",
        "Outcall": "₹7,000"
      },
      {
        "Duration": "2 Hours",
        "Incall": "₹9,000",
        "Outcall": "₹12,000"
      }
    ],
    "Phone": "+1-202-555-0101",
    "WhatsApp": "+1-202-555-0101",
    "ContactDemo": true
  },
  {
    "slug": "aaradhya",
    "name": "Aaradhya Reddy",
    "area": "Whitefield",
    "age": 26,
    "languages": [
      "English",
      "Telugu",
      "Hindi"
    ],
    "Height": 168,
    "Availability": "Available",
    "BreastSize": "34C",
    "DressSize": "M",
    "Nationality": "Indian",
    "City": "Bangalore",
    "Rates": [
      {
        "Duration": "1 Hour",
        "Incall": "₹5,500",
        "Outcall": "₹7,500"
      },
      {
        "Duration": "2 Hours",
        "Incall": "₹10,000",
        "Outcall": "₹13,000"
      }
    ],
    "Phone": "+1-202-555-0102",
    "WhatsApp": "+1-202-555-0102",
    "ContactDemo": true
  },
  {
    "slug": "aarzoo",
    "name": "Aarzoo Khan",
    "area": "BTM Layout",
    "age": 25,
    "languages": [
      "English",
      "Hindi",
      "Urdu"
    ],
    "Height": 162,
    "Availability": "By Appointment",
    "BreastSize": "32B",
    "DressSize": "S",
    "Nationality": "Indian",
    "City": "Bangalore",
    "Rates": [
      {
        "Duration": "1 Hour",
        "Incall": "₹4,500",
        "Outcall": "₹6,500"
      },
      {
        "Duration": "2 Hours",
        "Incall": "₹8,000",
        "Outcall": "₹11,000"
      }
    ],
    "Phone": "+1-202-555-0103",
    "WhatsApp": "+1-202-555-0103",
    "ContactDemo": true
  },
  {
    "slug": "aditi",
    "name": "Aditi Nair",
    "area": "Jayanagar",
    "age": 27,
    "languages": [
      "English",
      "Malayalam",
      "Hindi"
    ],
    "Height": 167,
    "Availability": "Available",
    "BreastSize": "34B",
    "DressSize": "M",
    "Nationality": "Indian",
    "City": "Bangalore",
    "Rates": [
      {
        "Duration": "1 Hour",
        "Incall": "₹5,000",
        "Outcall": "₹7,000"
      },
      {
        "Duration": "2 Hours",
        "Incall": "₹9,000",
        "Outcall": "₹12,000"
      }
    ],
    "Phone": "+1-202-555-0104",
    "WhatsApp": "+1-202-555-0104",
    "ContactDemo": true
  },
  {
    "slug": "aliya",
    "name": "Aliya Fernandes",
    "area": "Koramangala",
    "age": 23,
    "languages": [
      "English",
      "Hindi",
      "Konkani"
    ],
    "Height": 164,
    "Availability": "Available",
    "BreastSize": "32C",
    "DressSize": "S",
    "Nationality": "Indian",
    "City": "Bangalore",
    "Rates": [
      {
        "Duration": "1 Hour",
        "Incall": "₹4,800",
        "Outcall": "₹6,800"
      },
      {
        "Duration": "2 Hours",
        "Incall": "₹8,500",
        "Outcall": "₹11,500"
      }
    ],
    "Phone": "+1-202-555-0105",
    "WhatsApp": "+1-202-555-0105",
    "ContactDemo": true
  },
  {
    "slug": "anjali",
    "name": "Anjali Verma",
    "area": "HSR Layout",
    "age": 28,
    "languages": [
      "English",
      "Hindi"
    ],
    "Height": 170,
    "Availability": "By Appointment",
    "BreastSize": "36B",
    "DressSize": "L",
    "Nationality": "Indian",
    "City": "Bangalore",
    "Rates": [
      {
        "Duration": "1 Hour",
        "Incall": "₹6,000",
        "Outcall": "₹8,000"
      },
      {
        "Duration": "2 Hours",
        "Incall": "₹11,000",
        "Outcall": "₹14,000"
      }
    ],
    "Phone": "+1-202-555-0106",
    "WhatsApp": "+1-202-555-0106",
    "ContactDemo": true
  },
  {
    "slug": "ankita",
    "name": "Ankita Gowda",
    "area": "JP Nagar",
    "age": 25,
    "languages": [
      "English",
      "Kannada",
      "Hindi"
    ],
    "Height": 163,
    "Availability": "Available",
    "BreastSize": "34B",
    "DressSize": "M",
    "Nationality": "Indian",
    "City": "Bangalore",
    "Rates": [
      {
        "Duration": "1 Hour",
        "Incall": "₹5,000",
        "Outcall": "₹7,000"
      },
      {
        "Duration": "2 Hours",
        "Incall": "₹9,000",
        "Outcall": "₹12,000"
      }
    ],
    "Phone": "+1-202-555-0107",
    "WhatsApp": "+1-202-555-0107",
    "ContactDemo": true
  },
  {
    "slug": "bhoomika",
    "name": "Bhoomika Shetty",
    "area": "Malleshwaram",
    "age": 26,
    "languages": [
      "English",
      "Kannada",
      "Tulu"
    ],
    "Height": 166,
    "Availability": "Available",
    "BreastSize": "34C",
    "DressSize": "M",
    "Nationality": "Indian",
    "City": "Bangalore",
    "Rates": [
      {
        "Duration": "1 Hour",
        "Incall": "₹5,500",
        "Outcall": "₹7,500"
      },
      {
        "Duration": "2 Hours",
        "Incall": "₹10,000",
        "Outcall": "₹13,000"
      }
    ],
    "Phone": "+1-202-555-0108",
    "WhatsApp": "+1-202-555-0108",
    "ContactDemo": true
  },
  {
    "slug": "chetana",
    "name": "Chetana Rao",
    "area": "Marathahalli",
    "age": 24,
    "languages": [
      "English",
      "Kannada",
      "Hindi"
    ],
    "Height": 161,
    "Availability": "By Appointment",
    "BreastSize": "32B",
    "DressSize": "S",
    "Nationality": "Indian",
    "City": "Bangalore",
    "Rates": [
      {
        "Duration": "1 Hour",
        "Incall": "₹4,500",
        "Outcall": "₹6,500"
      },
      {
        "Duration": "2 Hours",
        "Incall": "₹8,000",
        "Outcall": "₹11,000"
      }
    ],
    "Phone": "+1-202-555-0109",
    "WhatsApp": "+1-202-555-0109",
    "ContactDemo": true
  },
  {
    "slug": "diana",
    "name": "Diana D'Souza",
    "area": "Brigade Road",
    "age": 27,
    "languages": [
      "English",
      "Hindi",
      "Konkani"
    ],
    "Height": 169,
    "Availability": "Available",
    "BreastSize": "34C",
    "DressSize": "M",
    "Nationality": "Indian",
    "City": "Bangalore",
    "Rates": [
      {
        "Duration": "1 Hour",
        "Incall": "₹6,000",
        "Outcall": "₹8,000"
      },
      {
        "Duration": "2 Hours",
        "Incall": "₹11,000",
        "Outcall": "₹14,000"
      }
    ],
    "Phone": "+1-202-555-0110",
    "WhatsApp": "+1-202-555-0110",
    "ContactDemo": true
  },
  {
    "slug": "diksha",
    "name": "Diksha Mishra",
    "area": "Electronic City",
    "age": 23,
    "languages": [
      "English",
      "Hindi"
    ],
    "Height": 160,
    "Availability": "Available",
    "BreastSize": "32B",
    "DressSize": "S",
    "Nationality": "Indian",
    "City": "Bangalore",
    "Rates": [
      {
        "Duration": "1 Hour",
        "Incall": "₹4,000",
        "Outcall": "₹6,000"
      },
      {
        "Duration": "2 Hours",
        "Incall": "₹7,500",
        "Outcall": "₹10,000"
      }
    ],
    "Phone": "+1-202-555-0111",
    "WhatsApp": "+1-202-555-0111",
    "ContactDemo": true
  },
  {
    "slug": "divya",
    "name": "Divya Menon",
    "area": "MG Road",
    "age": 29,
    "languages": [
      "English",
      "Malayalam",
      "Hindi"
    ],
    "Height": 171,
    "Availability": "By Appointment",
    "BreastSize": "36C",
    "DressSize": "L",
    "Nationality": "Indian",
    "City": "Bangalore",
    "Rates": [
      {
        "Duration": "1 Hour",
        "Incall": "₹6,500",
        "Outcall": "₹8,500"
      },
      {
        "Duration": "2 Hours",
        "Incall": "₹12,000",
        "Outcall": "₹15,000"
      }
    ],
    "Phone": "+1-202-555-0112",
    "WhatsApp": "+1-202-555-0112",
    "ContactDemo": true
  },
  {
    "slug": "drishti",
    "name": "Drishti Jain",
    "area": "Hebbal",
    "age": 24,
    "languages": [
      "English",
      "Hindi"
    ],
    "Height": 165,
    "Availability": "Available",
    "BreastSize": "34B",
    "DressSize": "M",
    "Nationality": "Indian",
    "City": "Bangalore",
    "Rates": [
      {
        "Duration": "1 Hour",
        "Incall": "₹5,000",
        "Outcall": "₹7,000"
      },
      {
        "Duration": "2 Hours",
        "Incall": "₹9,000",
        "Outcall": "₹12,000"
      }
    ],
    "Phone": "+1-202-555-0113",
    "WhatsApp": "+1-202-555-0113",
    "ContactDemo": true
  },
  {
    "slug": "geeta",
    "name": "Geeta Kulkarni",
    "area": "Banaswadi",
    "age": 30,
    "languages": [
      "English",
      "Hindi",
      "Kannada",
      "Marathi"
    ],
    "Height": 164,
    "Availability": "Available",
    "BreastSize": "34C",
    "DressSize": "M",
    "Nationality": "Indian",
    "City": "Bangalore",
    "Rates": [
      {
        "Duration": "1 Hour",
        "Incall": "₹5,500",
        "Outcall": "₹7,500"
      },
      {
        "Duration": "2 Hours",
        "Incall": "₹10,000",
        "Outcall": "₹13,000"
      }
    ],
    "Phone": "+1-202-555-0114",
    "WhatsApp": "+1-202-555-0114",
    "ContactDemo": true
  },
  {
    "slug": "harshita",
    "name": "Harshita Singh",
    "area": "KR Puram",
    "age": 25,
    "languages": [
      "English",
      "Hindi"
    ],
    "Height": 166,
    "Availability": "By Appointment",
    "BreastSize": "34B",
    "DressSize": "M",
    "Nationality": "Indian",
    "City": "Bangalore",
    "Rates": [
      {
        "Duration": "1 Hour",
        "Incall": "₹4,800",
        "Outcall": "₹6,800"
      },
      {
        "Duration": "2 Hours",
        "Incall": "₹8,500",
        "Outcall": "₹11,500"
      }
    ],
    "Phone": "+1-202-555-0115",
    "WhatsApp": "+1-202-555-0115",
    "ContactDemo": true
  },
  {
    "slug": "ishika",
    "name": "Ishika Patel",
    "area": "Majestic",
    "age": 23,
    "languages": [
      "English",
      "Hindi",
      "Gujarati"
    ],
    "Height": 162,
    "Availability": "Available",
    "BreastSize": "32B",
    "DressSize": "S",
    "Nationality": "Indian",
    "City": "Bangalore",
    "Rates": [
      {
        "Duration": "1 Hour",
        "Incall": "₹4,500",
        "Outcall": "₹6,500"
      },
      {
        "Duration": "2 Hours",
        "Incall": "₹8,000",
        "Outcall": "₹11,000"
      }
    ],
    "Phone": "+1-202-555-0116",
    "WhatsApp": "+1-202-555-0116",
    "ContactDemo": true
  },
  {
    "slug": "jasmin",
    "name": "Jasmin D'Silva",
    "area": "RR Nagar",
    "age": 28,
    "languages": [
      "English",
      "Hindi",
      "Konkani"
    ],
    "Height": 168,
    "Availability": "Available",
    "BreastSize": "34C",
    "DressSize": "M",
    "Nationality": "Indian",
    "City": "Bangalore",
    "Rates": [
      {
        "Duration": "1 Hour",
        "Incall": "₹5,500",
        "Outcall": "₹7,500"
      },
      {
        "Duration": "2 Hours",
        "Incall": "₹10,000",
        "Outcall": "₹13,000"
      }
    ],
    "Phone": "+1-202-555-0117",
    "WhatsApp": "+1-202-555-0117",
    "ContactDemo": true
  },
  {
    "slug": "jenny",
    "name": "Jenny Thomas",
    "area": "Shivajinagar",
    "age": 26,
    "languages": [
      "English",
      "Malayalam",
      "Hindi"
    ],
    "Height": 167,
    "Availability": "By Appointment",
    "BreastSize": "34B",
    "DressSize": "M",
    "Nationality": "Indian",
    "City": "Bangalore",
    "Rates": [
      {
        "Duration": "1 Hour",
        "Incall": "₹5,000",
        "Outcall": "₹7,000"
      },
      {
        "Duration": "2 Hours",
        "Incall": "₹9,000",
        "Outcall": "₹12,000"
      }
    ],
    "Phone": "+1-202-555-0118",
    "WhatsApp": "+1-202-555-0118",
    "ContactDemo": true
  },
  {
    "slug": "karishma",
    "name": "Karishma Das",
    "area": "Vijayanagar",
    "age": 27,
    "languages": [
      "English",
      "Hindi",
      "Bengali"
    ],
    "Height": 165,
    "Availability": "Available",
    "BreastSize": "34C",
    "DressSize": "M",
    "Nationality": "Indian",
    "City": "Bangalore",
    "Rates": [
      {
        "Duration": "1 Hour",
        "Incall": "₹5,000",
        "Outcall": "₹7,000"
      },
      {
        "Duration": "2 Hours",
        "Incall": "₹9,000",
        "Outcall": "₹12,000"
      }
    ],
    "Phone": "+1-202-555-0119",
    "WhatsApp": "+1-202-555-0119",
    "ContactDemo": true
  },
  {
    "slug": "kavya",
    "name": "Kavya Hegde",
    "area": "Yeshwantpur",
    "age": 25,
    "languages": [
      "English",
      "Kannada",
      "Hindi"
    ],
    "Height": 163,
    "Availability": "Available",
    "BreastSize": "32C",
    "DressSize": "S",
    "Nationality": "Indian",
    "City": "Bangalore",
    "Rates": [
      {
        "Duration": "1 Hour",
        "Incall": "₹4,800",
        "Outcall": "₹6,800"
      },
      {
        "Duration": "2 Hours",
        "Incall": "₹8,500",
        "Outcall": "₹11,500"
      }
    ],
    "Phone": "+1-202-555-0120",
    "WhatsApp": "+1-202-555-0120",
    "ContactDemo": true
  }
];
export const profileImages = Array.from(
  { length: 20 },
  (_, index) =>
    "/image/iescorts/profile-" + String(index + 1).padStart(2, "0") + ".jpg",
);
export const profiles: Profile[] = profileEntries.map((profile, index) => ({
  ...profile,
  image: profileImages[index % profileImages.length],
}));
export const blogposts = [
  { slug: "browsing-the-directory", title: "How to Browse the Directory" },
  { slug: "neighbourhood-guide", title: "A Guide to Bengaluru Neighbourhoods" },
  { slug: "responsible-publishing", title: "Responsible Publishing & Privacy" },
];
export const siteName = "Saumya Kapoor";
const configuredSiteUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim();
const vercelHost =
  process.env.VERCEL_PROJECT_PRODUCTION_URL || process.env.VERCEL_URL;
export const siteUrl = (
  configuredSiteUrl ||
  (vercelHost ? `https://${vercelHost}` : "http://localhost:3000")
).replace(/\/+$/, "");
export const isProductionDeployment = process.env.VERCEL_ENV === "production";
export const contactEmail = process.env.NEXT_PUBLIC_CONTACT_EMAIL?.trim();
