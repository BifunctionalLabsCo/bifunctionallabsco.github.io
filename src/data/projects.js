// Every project on the site, in the order /projects/ lists them.
// The landing page and the project page header both read from here.

const media = 'https://media.bifunctional.xyz/projects';

export const projects = [
  {
    slug: 'visual-shahnameh',
    name: 'The Visual Shahnameh',
    tagline: 'The Persian Book of Kings, as a world you can walk into',
    summary:
      'A thousand-year-old poem laid out on a Persian carpet. Light the lamp, watch the world weave itself, and step into its stories.',
    description:
      'The Persian Book of Kings, retold as a world you can walk into in your browser. A Bifunctional Labs project in collaboration with KnowB.',
    kind: 'Interactive storytelling',
    status: 'Live',
    since: { label: 'December 2026', datetime: '2026-12' },
    live: { url: 'https://epic.bifunctional.xyz', label: 'epic.bifunctional.xyz', action: 'Enter the world' },
    cover: {
      src: `${media}/visual-shahnameh/cover.webp`,
      alt: 'A Persian carpet floating in a purple sky, with mountains, cities and rivers standing on it',
    },
    ogImage: `${media}/visual-shahnameh/og.jpg`,
    facts: [
      ['Made by', 'Bifunctional Labs'],
      ['With', 'KnowB'],
      ['Runs on', 'Browser, phone or laptop'],
      ['Built with', 'three.js, a thread-drawing engine, Claude'],
    ],
    // Update when a journey opens. The copy on the project page counts them too.
    progress: { done: 3, total: 23, label: 'journeys open' },
  },
];

export const getProject = (slug) => projects.find((p) => p.slug === slug);
