import { useEffect, useState } from 'react';
import { articles as sampleArticles, journalists as sampleJournalists, categories as sampleCategories } from '../utils/sampleData';

export default function ArticleFilter() {
  const [articles, setArticles] = useState([]);
  const [filteredArticles, setFilteredArticles] = useState([]);
  const [journalists, setJournalists] = useState([]);
  const [categories, setCategories] = useState([]);
  const [journalistFilter, setJournalistFilter] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('');

  // Fetch all articles when component mounts
  useEffect(() => {
    fetchArticles();
    fetchJournalists();
    fetchCategories();
  }, []);

  const fetchArticles = async () => {
    setArticles(sampleArticles);
    setFilteredArticles(sampleArticles);
  };

  const fetchJournalists = async () => {
    setJournalists(sampleJournalists);
  };

  const fetchCategories = async () => {
    setCategories(sampleCategories);
  };

  const applyFilters = () => {
    setFilteredArticles(
      articles.filter((article) => {
        const matchJournalist = journalistFilter ? String(article.journalistId) === journalistFilter : true;
        const matchCategory = categoryFilter ? String(article.categoryId) === categoryFilter : true;
        return matchJournalist && matchCategory;
      }),
    );
  };

  const resetFilters = () => {
    setJournalistFilter('');
    setCategoryFilter('');
    setFilteredArticles(articles);
  };

  return (
    <div>
      <h2>Articles</h2>
      <div style={{ marginBottom: '20px', display: 'flex', gap: '10px' }}>
        <label htmlFor="journalistFilter">Filter by Journalist:</label>
        <select
          id="journalistFilter"
          value={journalistFilter}
          onChange={(e) => setJournalistFilter(e.target.value)}
        >
          <option value="">All Journalists</option>
          {journalists.map((journalist) => (
            <option key={journalist.id} value={journalist.id}>
              {journalist.name}
            </option>
          ))}
        </select>

        <label htmlFor="categoryFilter">Filter by Category:</label>
        <select
          id="categoryFilter"
          value={categoryFilter}
          onChange={(e) => setCategoryFilter(e.target.value)}
        >
          <option value="">All Categories</option>
          {categories.map((category) => (
            <option key={category.id} value={category.id}>
              {category.name}
            </option>
          ))}
        </select>

        <button onClick={applyFilters}>Apply Filters</button>
        <button onClick={resetFilters}>Reset Filters</button>
      </div>

      {filteredArticles.length === 0 ? (
        <p>No articles match the selected filters.</p>
      ) : (
        <ul>
          {filteredArticles.map((article) => (
            <li key={article.id} style={{ marginBottom: '12px' }}>
              <strong>{article.title}</strong> <br />
              <small>
                By Journalist #{article.journalistId} | Category #{article.categoryId}
              </small>
              <div style={{ marginTop: '6px' }}>
                <button disabled>Delete</button>
                <button disabled>Update</button>
                <button disabled>View</button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}