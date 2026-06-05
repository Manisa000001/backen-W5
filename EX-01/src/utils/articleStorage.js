const STORAGE_KEY = 'news-articles-v1';

const defaultArticles = [
  {
    id: 1,
    title: 'React Router in Practice',
    content: 'Learn how to build page navigation with React Router in a single-page app.',
    journalistId: 101,
    categoryId: 201,
  },
  {
    id: 2,
    title: 'Writing Maintainable Components',
    content: 'Good component structure makes your code easier to read, reuse, and test.',
    journalistId: 102,
    categoryId: 202,
  },
];

const readStorage = () => {
  const stored = localStorage.getItem(STORAGE_KEY);
  if (!stored) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(defaultArticles));
    return defaultArticles;
  }

  try {
    return JSON.parse(stored);
  } catch {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(defaultArticles));
    return defaultArticles;
  }
};

const writeStorage = (articles) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(articles));
};

export const getArticles = () => readStorage();

export const getArticleById = (id) => {
  const articles = readStorage();
  return articles.find((article) => Number(article.id) === Number(id));
};

export const createArticle = ({ title, content, journalistId, categoryId }) => {
  const articles = readStorage();
  const nextId = articles.length > 0 ? Math.max(...articles.map((article) => Number(article.id))) + 1 : 1;
  const newArticle = {
    id: nextId,
    title,
    content,
    journalistId: Number(journalistId),
    categoryId: Number(categoryId),
  };
  const updated = [...articles, newArticle];
  writeStorage(updated);
  return newArticle;
};

export const updateArticle = ({ id, title, content, journalistId, categoryId }) => {
  const articles = readStorage();
  const updated = articles.map((article) =>
    Number(article.id) === Number(id)
      ? { ...article, title, content, journalistId: Number(journalistId), categoryId: Number(categoryId) }
      : article,
  );
  writeStorage(updated);
  return updated.find((article) => Number(article.id) === Number(id));
};

export const deleteArticle = (id) => {
  const articles = readStorage();
  const updated = articles.filter((article) => Number(article.id) !== Number(id));
  writeStorage(updated);
  return updated;
};
