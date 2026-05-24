import { business } from "./business";

export interface NavLink { name: string; href: string }
export interface ImageRef { src: string; alt: string }

export interface Rider {
  slug: string;
  name: string;
  role: string;
  city: string;
  bio: string;
  bioLong: string[];
  image: ImageRef;
  stats: { label: string; value: string }[];
  bikes: string[];
  routes: { name: string; distance: string; note: string }[];
}

export interface FleetBike {
  code: string;
  name: string;
  category: string;
  range: string;
  motor: string;
  weight: string;
  topSpeed: string;
  price: string;
  blurb: string;
  image: ImageRef;
}

export interface RideEntry {
  date: string;
  day: string;
  time: string;
  ride: string;
  distance: string;
  pace: string;
  meetup: string;
  status: "open" | "full" | "members";
}

export interface ServiceItem {
  code: string;
  name: string;
  duration: string;
  price: string;
  details: string;
}

export interface SiteContent {
  nav: { links: NavLink[]; cta: NavLink };
  hero: {
    eyebrow: string;
    headline: string[];
    marqueeWords: string[];
    sublede: string;
    counters: { value: string; label: string; suffix?: string }[];
    image: ImageRef;
  };
  why: {
    section: string;
    heading: string;
    items: { no: string; title: string; body: string }[];
  };
  fleet: {
    section: string;
    heading: string;
    intro: string;
    items: FleetBike[];
  };
  rides: {
    section: string;
    heading: string;
    intro: string;
    entries: RideEntry[];
  };
  riders: {
    section: string;
    heading: string;
    intro: string;
    people: Rider[];
  };
  service: {
    section: string;
    heading: string;
    intro: string;
    items: ServiceItem[];
  };
  join: {
    section: string;
    heading: string;
    intro: string;
    membershipLevels: { value: string; label: string; description?: string }[];
    rideStyles: { value: string; label: string; description?: string }[];
    bikeStatus: { value: string; label: string; description?: string }[];
  };
  faq: {
    heading: string;
    items: { question: string; answer: string }[];
  };
  footer: {
    copyright: string;
    statement: string;
    links: NavLink[];
  };
  metadata: { title: string; description: string; ogImage: string };
}

export const content: SiteContent = {
  nav: {
    links: [
      { name: "Fleet", href: "#fleet" },
      { name: "Rides", href: "#rides" },
      { name: "Riders", href: "#riders" },
      { name: "Service", href: "#service" },
    ],
    cta: { name: "Join the collective", href: "#join" },
  },

  hero: {
    eyebrow: "Portland · Est. 2020 · 612 riders strong",
    headline: ["Ride", "electric", "together"],
    marqueeWords: ["BUILD →", "SERVICE →", "GROUP RIDES →", "TUNE →", "SWAP →", "DEMO →", "CARGO →", "COMMUTE →"],
    sublede:
      "Slipstream is an electric bike collective on SE Division. We build bikes, service everything we sell, and host four weekly group rides — Tuesday road, Thursday gravel, Saturday cargo run, Sunday social.",
    counters: [
      { value: "612", label: "Members" },
      { value: "84", label: "Bikes built", suffix: "/yr" },
      { value: "1,402", label: "Rides logged" },
      { value: "47k", label: "Group miles" },
    ],
    image: {
      src: "/images/hero.jpg",
      alt: "A cyclist on an electric bike riding through a Portland street at golden hour.",
    },
  },

  why: {
    section: "01",
    heading: "Five reasons to switch electric.",
    items: [
      { no: "01", title: "It is faster.", body: "An e-bike with a 250-watt motor will move you across Portland twice as fast as a car in rush hour. The bridge is unblocked." },
      { no: "02", title: "It is the gym.", body: "Pedal assist still means you pedal. We have members who lost 30 lb in the first year on the cargo bike to school." },
      { no: "03", title: "It is the truck.", body: "A long-tail cargo bike carries 400 lb. Two kids, a week of groceries, and the dog have all happened. Concurrently." },
      { no: "04", title: "It is the budget.", body: "$0.18 per charge. No gas, no oil change, no insurance. The bike pays for itself inside the first year." },
      { no: "05", title: "It is the city.", body: "Portland has 385 miles of bike infrastructure. We will show you all of it on the Saturday cargo run, four miles at a time." },
    ],
  },

  fleet: {
    section: "02",
    heading: "The fleet.",
    intro:
      "Hand-built in the shop on SE Division. Every bike comes with two years of free service, a 30-day swap, and a lifetime tune at the bench. Demo for an hour on any Saturday.",
    items: [
      {
        code: "SS-01",
        name: "Commuter Lite",
        category: "Daily",
        range: "60 mi",
        motor: "250W mid-drive",
        weight: "44 lb",
        topSpeed: "20 mph",
        price: "$2,890",
        blurb: "The everyday bridge-crosser. Slim, fast, and gone before you noticed.",
        image: { src: "/images/bike-01.jpg", alt: "A lightweight commuter electric bike against a wall." },
      },
      {
        code: "SS-02",
        name: "Long-Tail Cargo",
        category: "Cargo",
        range: "55 mi",
        motor: "750W mid-drive",
        weight: "78 lb",
        topSpeed: "20 mph",
        price: "$4,650",
        blurb: "Two kids on the back, a week of groceries up front. Family wagon, electric.",
        image: { src: "/images/bike-02.jpg", alt: "A long-tail electric cargo bike in a Portland street." },
      },
      {
        code: "SS-03",
        name: "Gravel Tourer",
        category: "Gravel",
        range: "80 mi",
        motor: "350W hub",
        weight: "38 lb",
        topSpeed: "28 mph",
        price: "$3,800",
        blurb: "The Forest Park bike. Knobby tires, drop bars, capable up Saltzman.",
        image: { src: "/images/bike-03.jpg", alt: "A gravel electric bike on a forest trail." },
      },
      {
        code: "SS-04",
        name: "Pedal-Free Pro",
        category: "Performance",
        range: "100 mi",
        motor: "500W mid-drive",
        weight: "42 lb",
        topSpeed: "28 mph",
        price: "$5,200",
        blurb: "The Tuesday road bike. Drop bars, top assist, 28 mph cruise.",
        image: { src: "/images/bike-04.jpg", alt: "A performance electric road bike at golden hour." },
      },
    ],
  },

  rides: {
    section: "03",
    heading: "Four rides every week. Always free.",
    intro:
      "We meet at the shop, ride together, and end at a coffee shop or a brewery — never the same one twice. Pace is held for the slowest. Helmets, lights, and a fully charged battery are the only ask.",
    entries: [
      { date: "Tue 03 Jun", day: "Tuesday", time: "06:30", ride: "Sunrise Road", distance: "22 mi", pace: "16 mph", meetup: "Shop · 6:00 a.m. coffee", status: "open" },
      { date: "Thu 05 Jun", day: "Thursday", time: "17:30", ride: "Forest Park Gravel", distance: "28 mi", pace: "12 mph", meetup: "Shop · 5:00 p.m. brief", status: "open" },
      { date: "Sat 07 Jun", day: "Saturday", time: "10:00", ride: "Cargo Run", distance: "14 mi", pace: "8 mph", meetup: "Shop · 9:30 a.m. kids welcome", status: "open" },
      { date: "Sun 08 Jun", day: "Sunday", time: "11:00", ride: "Slow Social", distance: "12 mi", pace: "10 mph", meetup: "Shop · noon brunch end", status: "open" },
      { date: "Tue 10 Jun", day: "Tuesday", time: "06:30", ride: "Sunrise Road", distance: "24 mi", pace: "17 mph", meetup: "Shop · longer route", status: "open" },
      { date: "Sat 14 Jun", day: "Saturday", time: "08:00", ride: "Hood River Out & Back", distance: "62 mi", pace: "Members only", meetup: "Shop · all-day", status: "members" },
    ],
  },

  riders: {
    section: "04",
    heading: "The collective.",
    intro:
      "Slipstream is run by four. The collective is six hundred and twelve. Below, the standing staff who'll see you on Tuesday morning. Click any photo for the full ride log and the favourite routes.",
    people: [
      {
        slug: "kai-tomori",
        name: "Kai Tomori",
        role: "Founder · Lead builder",
        city: "Portland, OR",
        bio: "Built the first bike in a garage in 2020. Now builds 84 a year.",
        bioLong: [
          "Built the first Slipstream bike in a garage on SE 28th in 2020. Now builds 84 a year out of the shop on Division.",
          "Holds a UCI bike mechanic certification and an engineering degree that does occasionally come in handy when something on a 750W mid-drive starts asking questions.",
          "Leads the Tuesday morning road ride. Has not missed one since the third week of April 2021.",
        ],
        image: { src: "/images/person-01.jpg", alt: "A bike builder in the shop working on a frame." },
        stats: [
          { label: "Member since", value: "2020" },
          { label: "Bikes built", value: "412" },
          { label: "Rides logged", value: "287" },
          { label: "Miles", value: "9,840" },
        ],
        bikes: ["SS-04 Pro", "SS-03 Gravel"],
        routes: [
          { name: "Tuesday Sunrise", distance: "22 mi", note: "Bridge loop. Coffee at the start." },
          { name: "Hood River O&B", distance: "62 mi", note: "Once a month. Members only." },
        ],
      },
      {
        slug: "amaya-russo",
        name: "Amaya Russo",
        role: "Service lead · Mechanic",
        city: "Portland, OR",
        bio: "Runs the bench. Tunes everything that rolls through the door.",
        bioLong: [
          "Came to Slipstream from a courier shop in San Francisco in 2022. Took over the service bench within four months and has been there since.",
          "Tunes everything that rolls through the door — Slipstream-built or not. Will diagnose a noise from across the shop. Holds the standing record for tubeless tire seating: nine seconds, July 2024.",
          "Runs the Thursday gravel ride out to Forest Park. Will fix your flat in the woods and tell you what caused it.",
        ],
        image: { src: "/images/person-02.jpg", alt: "A bike mechanic at a service bench in a Portland shop." },
        stats: [
          { label: "Member since", value: "2022" },
          { label: "Bikes serviced", value: "1,800+" },
          { label: "Rides logged", value: "164" },
          { label: "Miles", value: "5,400" },
        ],
        bikes: ["SS-03 Gravel", "SS-01 Lite"],
        routes: [
          { name: "Thursday Forest Park", distance: "28 mi", note: "Knobby tires. The Saltzman climb." },
          { name: "Sunday Slow Social", distance: "12 mi", note: "Brunch ride. Coffee both ways." },
        ],
      },
      {
        slug: "denver-okoro",
        name: "Denver Okoro",
        role: "Rides lead · Community",
        city: "Portland, OR",
        bio: "Plans every group ride. Knows the bridge schedule by heart.",
        bioLong: [
          "Joined Slipstream as a member in late 2020 and was hired to lead the rides program in 2022.",
          "Plans every group ride on the calendar — fifty-two per year, four per week, no exceptions. Knows the Steel Bridge schedule by heart and the Tilikum's after that.",
          "Leads the Saturday cargo run. The first half of every cargo run is for the kids; the second half is for the parents. Both halves end at the same coffee shop.",
        ],
        image: { src: "/images/person-03.jpg", alt: "A cyclist leading a group ride through the city." },
        stats: [
          { label: "Member since", value: "2020" },
          { label: "Group rides led", value: "208" },
          { label: "Rides logged", value: "312" },
          { label: "Miles", value: "10,200" },
        ],
        bikes: ["SS-02 Cargo", "SS-04 Pro"],
        routes: [
          { name: "Saturday Cargo Run", distance: "14 mi", note: "Kids on the back. Coffee at the half." },
          { name: "Sunday Slow Social", distance: "12 mi", note: "Brunch. Always somewhere new." },
        ],
      },
      {
        slug: "priya-gulati",
        name: "Priya Gulati",
        role: "Shop · Sales & demo",
        city: "Portland, OR",
        bio: "Sets up every demo. Runs the floor on weekends.",
        bioLong: [
          "Came from a cargo-bike co-op in Brooklyn in 2023. Set up the demo program in the first six months and has been refining it since.",
          "Runs the shop floor every Saturday from open to close, and most weekday afternoons. Will set up a one-hour demo for anyone who walks in, on any bike on the floor.",
          "Holds the standing record for first-week-after-purchase miles ridden by a new member: 142 miles, May 2024. Will tell you about it.",
        ],
        image: { src: "/images/person-04.jpg", alt: "A bike shop staff member on the showroom floor." },
        stats: [
          { label: "Member since", value: "2023" },
          { label: "Demos run", value: "468" },
          { label: "Rides logged", value: "94" },
          { label: "Miles", value: "3,100" },
        ],
        bikes: ["SS-01 Lite", "SS-02 Cargo"],
        routes: [
          { name: "Sunday Slow Social", distance: "12 mi", note: "Most weeks. Coffee end." },
          { name: "Saturday Cargo Run", distance: "14 mi", note: "Sometimes — the dog comes." },
        ],
      },
    ],
  },

  service: {
    section: "05",
    heading: "Service. Tune. Swap. Repair.",
    intro:
      "Bench service open Tue–Sat. We service everything we sell at no charge for the first two years. Anything else is on the published rate. Walk-ins welcome before noon; reserve a slot for the afternoon.",
    items: [
      { code: "S.01", name: "Tune-up — full", duration: "90 min", price: "$120", details: "Drivetrain, brakes, shifting, battery health, motor diagnostic, tubeless seat." },
      { code: "S.02", name: "Battery diagnostic", duration: "30 min", price: "$45", details: "Connect to the BMS, full cycle test, swap if needed (warranty inquiry first)." },
      { code: "S.03", name: "Flat repair", duration: "20 min", price: "$25", details: "Tube or tubeless. Walk-in or wait. Coffee on the shop while you do." },
      { code: "S.04", name: "Brake bleed (per caliper)", duration: "30 min", price: "$60", details: "Hydraulic only. Mineral oil or DOT — whichever your system runs." },
      { code: "S.05", name: "Motor swap", duration: "4 hr", price: "From $480", details: "Same-day on stocked motors. Three-day on order. Loaner bike included." },
      { code: "S.06", name: "Wheel build", duration: "Next day", price: "$220", details: "Custom hand-built wheels at the bench. Spokes from PDX Bike Spoke Co." },
    ],
  },

  join: {
    section: "06",
    heading: "Join the collective.",
    intro:
      "Free to join. Tell us a little about how you'd like to ride and the shop will follow up within a day. Membership unlocks Tuesday and Thursday rides, the service discount, and the Hood River out-and-back once a month.",
    membershipLevels: [
      { value: "free", label: "Free", description: "Saturday cargo + Sunday social. Open to all." },
      { value: "core", label: "Core · $8/mo", description: "+ Tuesday road, Thursday gravel, 10% off service." },
      { value: "pro", label: "Pro · $24/mo", description: "+ Hood River monthly, free service the first 2 yrs." },
    ],
    rideStyles: [
      { value: "road", label: "Road", description: "Drop bars, faster pace, longer days." },
      { value: "gravel", label: "Gravel", description: "Forest Park, fire roads, mixed surface." },
      { value: "cargo", label: "Cargo", description: "Kids, groceries, the whole errand list." },
      { value: "commute", label: "Commute", description: "Daily bridge crossing, in any weather." },
      { value: "social", label: "Social", description: "I'm here for the coffee." },
    ],
    bikeStatus: [
      { value: "have-electric", label: "I have an e-bike", description: "We service it, you ride. Welcome." },
      { value: "have-bike", label: "I have a regular bike", description: "Bring it. We'll fit you to the rides that work." },
      { value: "looking", label: "Looking to buy", description: "Come in for a free hour-long demo on Saturday." },
      { value: "first-time", label: "Brand new to riding", description: "We'll start with the Sunday social. Trust us." },
    ],
  },

  faq: {
    heading: "Common questions.",
    items: [
      {
        question: "Do I need to own a Slipstream bike to join?",
        answer:
          "No. Membership is open to anyone who rides on two wheels with a motor (or wants to). Most of our group rides are open to non-members for the first three rides; after that we ask you to sign up at one of the paid tiers to keep the routes plannable.",
      },
      {
        question: "What if I've never ridden an e-bike before?",
        answer:
          "Start with a free demo. Come in any Saturday between 10 and 4 and Priya will set you up on an SS-01 Commuter Lite for an hour with no paperwork. The Sunday Slow Social ride at 11 a.m. is also designed for first-timers, full stop.",
      },
      {
        question: "How does the service work?",
        answer:
          "Tue–Sat, 10 a.m. to 6 p.m. Walk-ins are taken before noon; afternoons run on appointment. Slipstream-built bikes get free service for the first two years from purchase. Everything else runs on the published rate — see the service section above.",
      },
      {
        question: "Where do the group rides go?",
        answer:
          "Tuesday is a road loop across the bridges — usually 22 miles, the route changes weekly. Thursday is Forest Park gravel — 28 miles up Leif Erickson and back. Saturday is the cargo run, 14 miles family-paced. Sunday is the slow social, 12 miles ending at brunch. All four start at the shop.",
      },
    ],
  },

  footer: {
    copyright: `© ${new Date().getFullYear()} ${business.name} · A bike collective on SE Division`,
    statement: "We are a worker-owned collective. Open Tue–Sat 10–6, Sun 11–4. Closed Monday for the road ride.",
    links: [
      { name: "Demos", href: "#fleet" },
      { name: "Service", href: "#service" },
      { name: "Privacy", href: "#footer" },
      { name: "Careers", href: "#footer" },
    ],
  },

  metadata: {
    title: `${business.name} — Electric bike collective in Portland`,
    description:
      "Slipstream is an electric bike collective on SE Division in Portland. We build bikes, service everything we sell, and host four weekly group rides.",
    ogImage: "/opengraph-image",
  },
};
