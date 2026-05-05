export type Project = {
  slug: string;
  title: string;
  category: "Building Construction" | "Asphalt Paving" | "Roadwork";
  location: string;
  metric: string;
  description: string;
  image: string;
  featured?: boolean;
};

export const projects: Project[] = [
  {
    slug: "main-boulevard-resurfacing",
    title: "Main Boulevard Resurfacing",
    category: "Asphalt Paving",
    location: "Blue Area, Islamabad",
    metric: "5 km Length",
    description:
      "Comprehensive milling and resurfacing of a 5km stretch of main arterial road in the central business district. Executed under strict night-time schedules to minimize traffic disruption, utilizing high-grade asphalt mix for extended durability under heavy commercial loads.",
    image: "/asphalt.jpg",
    featured: true,
  },
  {
    slug: "capital-heights-tower",
    title: "Capital Heights Tower",
    category: "Building Construction",
    location: "F-7, Islamabad",
    metric: "24 Floors",
    description:
      "A 24-storey mixed-use commercial tower with reinforced concrete core, structural steel framing, and a curtain-wall facade. Delivered on a strict 28-month schedule.",
    image: "/structure1.jpg",
  },
  {
    slug: "g-block-residential-complex",
    title: "G-Block Residential Complex",
    category: "Building Construction",
    location: "G-13, Islamabad",
    metric: "180 Units",
    description:
      "A 180-unit residential complex built across four blocks with deep foundations, integrated parking levels, and modern seismic detailing.",
    image: "/structure2.jpg",
  },
  {
    slug: "industrial-park-network",
    title: "Industrial Park Road Network",
    category: "Roadwork",
    location: "I-9, Islamabad",
    metric: "12 km Network",
    description:
      "Full grading, sub-base preparation, and high-load asphalt paving for a 12 km internal road network serving a logistics and manufacturing park.",
    image: "/buildings.jpg",
  },
  {
    slug: "civic-plaza-mall",
    title: "Civic Plaza Mall",
    category: "Building Construction",
    location: "Blue Area, Islamabad",
    metric: "120,000 sqft",
    description:
      "A flagship retail destination with a column-free atrium, structural steel roof, and integrated multi-level parking podium.",
    image: "/structure3.jpg",
  },
];
