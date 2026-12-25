
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function NewPost({ addPost }) {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    title: '',
    author: '',
    category: 'Computer Science',
    body: ''
  });

  const [errors, setErrors] = useState({});

  function handleChange(event) {
    const { name, value } = event.target;

    setFormData(current => ({
      ...current,
      [name]: value
    }));

    setErrors(current => ({
      ...current,
      [name]: ''
    }));
  }

  function handleSubmit(event) {
    event.preventDefault();

    const newErrors = {};

    if (!formData.title.trim()) {
      newErrors.title = 'Please enter an article title.';
    }

    if (!formData.author.trim()) {
      newErrors.author = 'Please enter your name.';
    }

    if (!formData.body.trim()) {
      newErrors.body = 'Please enter educational content.';
    } else if (formData.body.trim().length < 20) {
      newErrors.body = 'Write at least 20 characters.';
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    addPost({
      title: formData.title.trim(),
      author: formData.author.trim(),
      category: formData.category,
      body: formData.body.trim()
    });

    navigate('/');
  }

  return (
    <section className="form-container">

      <div className="form-heading">
        <span className="hero-label">
          SHARE YOUR KNOWLEDGE
        </span>

        <h1>Create an Educational Article</h1>

        <p>
          Share useful information and help others learn.
        </p>
      </div>

      <form onSubmit={handleSubmit} noValidate>

        <div className="form-group">
          <label htmlFor="title">Article Title</label>

          <input
            id="title"
            name="title"
            type="text"
            placeholder="Example: Introduction to Physics"
            value={formData.title}
            onChange={handleChange}
          />

          {errors.title && (
            <small className="field-error">
              {errors.title}
            </small>
          )}
        </div>

        <div className="form-group">
          <label htmlFor="author">Author Name</label>

          <input
            id="author"
            name="author"
            type="text"
            placeholder="Enter author name"
            value={formData.author}
            onChange={handleChange}
          />

          {errors.author && (
            <small className="field-error">
              {errors.author}
            </small>
          )}
        </div>

        <div className="form-group">
          <label htmlFor="category">
            Subject Category
          </label>

          <select
            id="category"
            name="category"
            value={formData.category}
            onChange={handleChange}
          >
            <option>Computer Science</option>
            <option>Mathematics</option>
            <option>Physics</option>
            <option>Chemistry</option>
            <option>Biology</option>
            <option>Technology</option>
          </select>
        </div>

        <div className="form-group">
          <label htmlFor="body">Article Content</label>

          <textarea
            id="body"
            name="body"
            rows="8"
            placeholder="Explain an educational topic..."
            value={formData.body}
            onChange={handleChange}
          />

          {errors.body && (
            <small className="field-error">
              {errors.body}
            </small>
          )}
        </div>

        <button type="submit" className="submit-button">
          Publish Article
        </button>

      </form>
    </section>
  );
}

export default NewPost;
