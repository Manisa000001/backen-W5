import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { getArticles, deleteArticle as removeArticle } from '../utils/articleStorage';

export default function ArticleList() {
  const [articles, setArticles] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    fetchArticles();
  }, []);

  const fetchArticles = async () => {
    const results = getArticles();
    setArticles(results);
  };

  const deleteArticle = async (id) => {
    removeArticle(id);
    setArticles((current) => current.filter((article) => Number(article.id) !== Number(id)));
  };

  return (
    <div>
      {/* Navigation Links */}
      <nav style={{ marginBottom: '20px' }}>
        <Link to="/" style={{ marginRight: '10px' }}>📄 View Articles</Link>
        <Link to="/add"> ➕ Add Article</Link>
      </nav>

      <h2>Articles</h2>
      {articles.length === 0 ? (
        <p>No articles available. Add a new article to get started.</p>
      ) : (
        <ul>
          {articles.map((article) => (
            <li key={article.id} style={{ marginBottom: '12px' }}>
              <strong>{article.title}</strong> <br />
              <small>
                By Journalist #{article.journalistId} | Category #{article.categoryId}
              </small>
              <div style={{ marginTop: '8px', display: 'flex', gap: '8px' }}>
                <button onClick={() => deleteArticle(article.id)}>Delete</button>
                <button onClick={() => navigate(`/update/${article.id}`)}>Update</button>
                <button onClick={() => navigate(`/articles/${article.id}`)}>View</button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}