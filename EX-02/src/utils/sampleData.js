export const articles = [
  {
    id: 1,
    title: 'React Filtering Patterns',
    content: 'Explore how to keep filter state and render matching article results quickly.',
    journalistId: 1001,
    categoryId: 2001,
  },
  {
    id: 2,
    title: 'Writing Searchable UIs',
    content: 'Good UI state helps users discover content with filters and sorting.',
    journalistId: 1002,
    categoryId: 2002,
  },
  {
    id: 3,
    title: 'Building Reusable Components',
    content: 'Reuse UI pieces like select controls and list items for faster development.',
    journalistId: 1001,
    categoryId: 2002,
  },
];

export const journalists = [
  { id: 1001, name: 'Anna Lopez' },
  { id: 1002, name: 'Marcus Chen' },
];

export const categories = [
  { id: 2001, name: 'Technology' },
  { id: 2002, name: 'Business' },
];
