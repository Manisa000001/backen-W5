import { useEffect, useState } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import { getArticleById, updateArticle } from '../utils/articleStorage';

export default function UpdateArticleForm() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [form, setForm] = useState({
    title: '',
    content: '',
    journalistId: '',
    categoryId: '',
  });
  const [error, setError] = useState('');

  useEffect(() => {
    const existing = getArticleById(id);
    if (!existing) {
      setError('Article not found.');
      return;
    }

    setForm({
      title: existing.title,
      content: existing.content,
      journalistId: existing.journalistId,
      categoryId: existing.categoryId,
    });
  }, [id]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.title || !form.content || !form.journalistId || !form.categoryId) {
      alert('Please complete every field before updating.');
      return;
    }

    updateArticle({
      id,
      title: form.title,
      content: form.content,
      journalistId: form.journalistId,
      categoryId: form.categoryId,
    });

    navigate('/');
  };

  if (error) {
    return (
      <div>
        <p>{error}</p>
        <Link to="/">Back to articles</Link>
      </div>
    );
  }

  return (
    <div>
      <nav style={{ marginBottom: '20px' }}>
        <Link to="/">📄 View Articles</Link>
      </nav>
      <form onSubmit={handleSubmit}>
        <h3>Update Article</h3>
        <input name="title" value={form.title} onChange={handleChange} placeholder="Title" required /><br />
        <textarea name="content" value={form.content} onChange={handleChange} placeholder="Content" required /><br />
        <input
          name="journalistId"
          value={form.journalistId}
          onChange={handleChange}
          placeholder="Journalist ID"
          required
        /><br />
        <input
          name="categoryId"
          value={form.categoryId}
          onChange={handleChange}
          placeholder="Category ID"
          required
        /><br />
        <button type="submit">Update</button>
      </form>
    </div>
  );
}
