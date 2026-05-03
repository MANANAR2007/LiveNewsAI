const now = new Date();

function hoursAgo(hours) {
  return new Date(now.getTime() - hours * 60 * 60 * 1000).toISOString();
}

export const MOCK_ARTICLES = [
  {
    source: { name: 'Tech Ledger' },
    author: 'Maya Chen',
    title: 'Chipmakers race to ship cooler AI accelerators for enterprise data centers',
    description:
      'New liquid-cooled accelerator designs are moving from pilot programs to mainstream enterprise deployments as demand for AI inference capacity rises.',
    content:
      'Hardware vendors are focusing on thermal efficiency, lower operating costs, and faster inference performance for companies scaling AI workloads.',
    url: 'https://example.com/tech/ai-accelerators',
    urlToImage:
      'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1200&q=80',
    publishedAt: hoursAgo(1),
    category: 'technology',
  },
  {
    source: { name: 'Cloud Current' },
    author: 'Nolan Patel',
    title: 'Major cloud platforms add controls for AI model governance',
    description:
      'New dashboards help teams track prompts, model usage, evaluation results, and sensitive data flows across production AI apps.',
    content:
      'The tooling reflects a broader shift from AI prototypes to governed systems with audit trails, access controls, and measurable quality checks.',
    url: 'https://example.com/tech/model-governance',
    urlToImage:
      'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=1200&q=80',
    publishedAt: hoursAgo(2),
    category: 'technology',
  },
  {
    source: { name: 'Market North' },
    author: 'Avery Brooks',
    title: 'Retail sales improve as consumers shift toward value-focused brands',
    description:
      'Analysts say steady wages and targeted discounts helped several retailers post stronger quarterly results than expected.',
    content:
      'Executives warned that shoppers remain selective, but traffic trends improved across groceries, apparel, and household goods.',
    url: 'https://example.com/business/retail-sales',
    urlToImage:
      'https://images.unsplash.com/photo-1556742502-ec7c0e9f34b1?auto=format&fit=crop&w=1200&q=80',
    publishedAt: hoursAgo(3),
    category: 'business',
  },
  {
    source: { name: 'Finance Daily' },
    author: 'Sofia Grant',
    title: 'Startups turn cautious as late-stage funding rounds take longer to close',
    description:
      'Founders are extending runway and prioritizing revenue quality while investors ask for clearer paths to durable margins.',
    content:
      'The funding environment has not frozen, but diligence cycles are longer and valuations remain uneven across sectors.',
    url: 'https://example.com/business/startup-funding',
    urlToImage:
      'https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=1200&q=80',
    publishedAt: hoursAgo(5),
    category: 'business',
  },
  {
    source: { name: 'Global Sportwire' },
    author: 'Lena Ortiz',
    title: 'Underdogs reach final after dramatic extra-time winner',
    description:
      'A late goal sealed a comeback victory and set up a championship match that few analysts predicted at the start of the season.',
    content:
      'The team credited disciplined defending, a deep bench, and aggressive second-half substitutions for the surprise run.',
    url: 'https://example.com/sports/extra-time-winner',
    urlToImage:
      'https://images.unsplash.com/photo-1522778119026-d647f0596c20?auto=format&fit=crop&w=1200&q=80',
    publishedAt: hoursAgo(4),
    category: 'sports',
  },
  {
    source: { name: 'Court Report' },
    author: 'Evan Miles',
    title: 'Tennis champion returns from injury with straight-sets win',
    description:
      'The former number one showed sharp movement and a stronger serve in a confident first match back on tour.',
    content:
      'Coaches said the result was encouraging, though the next round will bring a more aggressive opponent.',
    url: 'https://example.com/sports/tennis-return',
    urlToImage:
      'https://images.unsplash.com/photo-1554068865-24cecd4e34b8?auto=format&fit=crop&w=1200&q=80',
    publishedAt: hoursAgo(6),
    category: 'sports',
  },
  {
    source: { name: 'Tech Ledger' },
    author: 'Rina Walsh',
    title: 'Open-source database project releases faster vector search engine',
    description:
      'The release improves hybrid search performance and adds operational tooling for teams building retrieval-heavy AI products.',
    content:
      'Maintainers said the project focused on predictable latency, easier indexing, and stronger observability for production deployments.',
    url: 'https://example.com/tech/vector-search',
    urlToImage:
      'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80',
    publishedAt: hoursAgo(7),
    category: 'technology',
  },
  {
    source: { name: 'Market North' },
    author: 'Jordan Kim',
    title: 'Energy firms expand grid storage investments after record demand week',
    description:
      'Utilities are accelerating battery storage projects to manage peak loads and smooth renewable power supply.',
    content:
      'The investments follow a week of high electricity demand that tested reserve margins across several regions.',
    url: 'https://example.com/business/grid-storage',
    urlToImage:
      'https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=1200&q=80',
    publishedAt: hoursAgo(8),
    category: 'business',
  },
  {
    source: { name: 'AI Dispatch' },
    author: 'Priya Shah',
    title: 'AI labs release smaller reasoning models for business automation',
    description:
      'New compact models are aimed at customer support, document review, and operations teams that need lower latency and predictable costs.',
    content:
      'Vendors say demand is shifting toward specialized models that can run high-volume workflows without the price of frontier systems.',
    url: 'https://example.com/ai/smaller-reasoning-models',
    urlToImage:
      'https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=1200&q=80',
    publishedAt: hoursAgo(1.5),
    category: 'ai',
  },
  {
    source: { name: 'Enterprise AI Review' },
    author: 'Marcus Lee',
    title: 'Businesses test smaller AI reasoning models for support automation',
    description:
      'Pilot programs show companies pairing compact AI models with human review to speed up repetitive service and back-office tasks.',
    content:
      'The approach is designed to improve response times while keeping sensitive decisions auditable and easy to escalate.',
    url: 'https://example.com/ai/business-reasoning-models',
    urlToImage:
      'https://images.unsplash.com/photo-1620712943543-bcc4688e7485?auto=format&fit=crop&w=1200&q=80',
    publishedAt: hoursAgo(2.2),
    category: 'ai',
  },
  {
    source: { name: 'Policy Monitor' },
    author: 'Elena Novak',
    title: 'World leaders resume climate finance talks before summer summit',
    description:
      'Negotiators are working on new funding commitments for climate adaptation, energy resilience, and disaster recovery programs.',
    content:
      'Officials said the talks remain difficult, but several countries are pushing for clearer accountability around pledged funds.',
    url: 'https://example.com/world/climate-finance-talks',
    urlToImage:
      'https://images.unsplash.com/photo-1529107386315-e1a2ed48a620?auto=format&fit=crop&w=1200&q=80',
    publishedAt: hoursAgo(2.8),
    category: 'world',
  },
  {
    source: { name: 'Global Brief' },
    author: 'Samira Haddad',
    title: 'Climate finance negotiations restart as global summit approaches',
    description:
      'Diplomats are trying to narrow differences over adaptation funding and reporting rules before leaders meet later this year.',
    content:
      'Several delegations called for faster deployment of funds to regions facing more frequent floods, droughts, and heat waves.',
    url: 'https://example.com/world/climate-negotiations',
    urlToImage:
      'https://images.unsplash.com/photo-1532375810709-75b1da00537c?auto=format&fit=crop&w=1200&q=80',
    publishedAt: hoursAgo(3.5),
    category: 'world',
  },
  {
    source: { name: 'Global Brief' },
    author: 'Noah Singh',
    title: 'Ports reopen after regional trade dispute shows signs of easing',
    description:
      'Shipping companies are restoring schedules after officials announced a temporary framework to reduce customs delays.',
    content:
      'Businesses welcomed the move but warned that several weeks of disruption will take time to clear from supply chains.',
    url: 'https://example.com/world/ports-reopen',
    urlToImage:
      'https://images.unsplash.com/photo-1494412519320-aa613dfb7738?auto=format&fit=crop&w=1200&q=80',
    publishedAt: hoursAgo(5.2),
    category: 'world',
  },
];
