import { useEffect, useState } from "react";

const emptyValues = {
  title: "",
  body: "",
  category: "General",
  priority: "Normal",
  publishDate: "",
  image: ""
};

function formatDateInput(value) {
  if (!value) return "";
  return new Date(value).toISOString().slice(0, 10);
}

export default function NoticeForm({ notice, onSubmit, submitting }) {
  const [values, setValues] = useState(emptyValues);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (!notice) {
      setValues(emptyValues);
      return;
    }

    setValues({
      title: notice.title || "",
      body: notice.body || "",
      category: notice.category || "General",
      priority: notice.priority || "Normal",
      publishDate: formatDateInput(notice.publishDate),
      image: notice.image || ""
    });
  }, [notice]);

  function updateField(event) {
    const { name, value } = event.target;
    setValues((current) => ({ ...current, [name]: value }));
    setErrors((current) => ({ ...current, [name]: "" }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setErrors({});
    const result = await onSubmit(values);
    if (result?.errors) setErrors(result.errors);
  }

  return (
    <form className="notice-form" onSubmit={handleSubmit} noValidate>
      <div className="field">
        <label htmlFor="title">Title</label>
        <input
          id="title"
          name="title"
          type="text"
          value={values.title}
          onChange={updateField}
          maxLength={120}
          required
        />
        {errors.title ? <p className="error">{errors.title}</p> : null}
      </div>

      <div className="field">
        <label htmlFor="body">Body</label>
        <textarea
          id="body"
          name="body"
          rows="7"
          value={values.body}
          onChange={updateField}
          required
        />
        {errors.body ? <p className="error">{errors.body}</p> : null}
      </div>

      <div className="form-grid">
        <div className="field">
          <label htmlFor="category">Category</label>
          <select id="category" name="category" value={values.category} onChange={updateField}>
            <option value="Exam">Exam</option>
            <option value="Event">Event</option>
            <option value="General">General</option>
          </select>
          {errors.category ? <p className="error">{errors.category}</p> : null}
        </div>

        <div className="field">
          <label htmlFor="priority">Priority</label>
          <select id="priority" name="priority" value={values.priority} onChange={updateField}>
            <option value="Normal">Normal</option>
            <option value="Urgent">Urgent</option>
          </select>
          {errors.priority ? <p className="error">{errors.priority}</p> : null}
        </div>

        <div className="field">
          <label htmlFor="publishDate">Publish Date</label>
          <input
            id="publishDate"
            name="publishDate"
            type="date"
            value={values.publishDate}
            onChange={updateField}
            required
          />
          {errors.publishDate ? <p className="error">{errors.publishDate}</p> : null}
        </div>
      </div>

      <div className="field">
        <label htmlFor="image">Image URL</label>
        <input
          id="image"
          name="image"
          type="url"
          value={values.image}
          onChange={updateField}
          placeholder="https://example.com/notice-image.jpg"
        />
      </div>

      <button className="primary-button" type="submit" disabled={submitting}>
        {submitting ? "Saving..." : notice ? "Update Notice" : "Create Notice"}
      </button>
    </form>
  );
}
