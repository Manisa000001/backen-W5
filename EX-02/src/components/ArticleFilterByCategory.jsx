import { useEffect, useState } from 'react';
import { articles as sampleArticles, categories as sampleCategories } from '../utils/sampleData';

export default function ArticleFilterByCategory() {
  const [articles, setArticles] = useState([]);
  const [filteredArticles, setFilteredArticles] = useState([]);
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('');

  // Fetch all articles when component mounts
  useEffect(() => {
    fetchArticles();
    fetchCategories();
  }, []);

  const fetchArticles = async () => {
    setArticles(sampleArticles);
    setFilteredArticles(sampleArticles);
  };

  const fetchCategories = async () => {
    setCategories(sampleCategories);
  };

  const applyFilters = () => {
    setFilteredArticles(
      articles.filter((article) => {
        if (!selectedCategory) return true;
        return String(article.categoryId) === selectedCategory;
      }),
    );
  };

  const resetFilters = () => {
    setSelectedCategory('');
    setFilteredArticles(articles);
  };

  return (
    <div>
      <h2>Articles</h2>
      <div style={{ marginBottom: '20px', display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
        <label htmlFor="categoryFilter">Filter by Category:</label>
        <select
          id="categoryFilter"
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value)}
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
        <p>No articles match the selected category.</p>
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