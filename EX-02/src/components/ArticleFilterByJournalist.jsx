import { useEffect, useState } from 'react';
import { articles as sampleArticles, journalists as sampleJournalists } from '../utils/sampleData';

export default function ArticleFilterByJournalist() {
  const [articles, setArticles] = useState([]);
  const [filteredArticles, setFilteredArticles] = useState([]);
  const [journalists, setJournalists] = useState([]);
  const [selectedJournalist, setSelectedJournalist] = useState('');

  // Fetch all articles when component mounts
  useEffect(() => {
    fetchArticles();
    fetchJournalists();
  }, []);

  const fetchArticles = async () => {
    setArticles(sampleArticles);
    setFilteredArticles(sampleArticles);
  };

  const fetchJournalists = async () => {
    setJournalists(sampleJournalists);
  };

  const applyFilters = () => {
    setFilteredArticles(
      articles.filter((article) => {
        if (!selectedJournalist) return true;
        return String(article.journalistId) === selectedJournalist;
      }),
    );
  };

  const resetFilters = () => {
    setSelectedJournalist('');
    setFilteredArticles(articles);
  };

  return (
    <div>
      <h2>Articles</h2>
      <div style={{ marginBottom: '20px', display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
        <label htmlFor="journalistFilter">Filter by Journalist:</label>
        <select
          id="journalistFilter"
          value={selectedJournalist}
          onChange={(e) => setSelectedJournalist(e.target.value)}
        >
          <option value="">All Journalists</option>
          {journalists.map((journalist) => (
            <option key={journalist.id} value={journalist.id}>
              {journalist.name}
            </option>
          ))}
        </select>

        <button onClick={applyFilters}>Apply Filters</button>
        <button onClick={resetFilters}>Reset Filters</button>
      </div>

      {filteredArticles.length === 0 ? (
        <p>No articles match the selected journalist.</p>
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