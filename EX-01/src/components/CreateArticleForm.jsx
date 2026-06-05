import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { createArticle } from '../utils/articleStorage';

export default function CreateArticleForm() {
  const [form, setForm] = useState({
    title: '',
    content: '',
    journalistId: '',
    categoryId: '',
  });
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.title || !form.content || !form.journalistId || !form.categoryId) {
      alert('Please fill in every field before submitting.');
      return;
    }

    createArticle({
      title: form.title,
      content: form.content,
      journalistId: form.journalistId,
      categoryId: form.categoryId,
    });

    navigate('/');
  };

  return (
    <div>
      <nav style={{ marginBottom: '20px' }}>
        <Link to="/" style={{ marginRight: '10px' }}>📄 View Articles</Link>
        <Link to="/add"> ➕ Add Article</Link>
      </nav>

      <h2>Add New Article</h2>
      <form onSubmit={handleSubmit}>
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
        <button type="submit">Add</button>
      </form>
    </div>
  );
}
