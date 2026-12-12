// Article records power the homepage, archive, and forthcoming page templates
// Add authored body markup and change status to published when a draft is ready
export const articles = [
  {
    slug: 'pacing-the-frontier',
    category: 'Artificial intelligence',
    art: 'frontier.svg',
    title: 'Pacing the Frontier',
    description: 'Coming soon — How quickly should AI development move, and who sets the pace?',
    status: 'coming-soon',
    featured: true,
  },
  {
    slug: 'codebreaker-2026',
    category: 'Cybersecurity',
    // Agency seal from https://commons.wikimedia.org/wiki/File:Seal_of_the_U.S._National_Security_Agency.svg
    art: 'nsa-seal.svg',
    title: 'NSA Codebreaker 2026',
    description: 'Coming soon — Notes on the 2026 NSA Codebreaker Challenge.',
    status: 'coming-soon',
    featured: true,
  },
];
