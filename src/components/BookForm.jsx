import { useState } from "react";

export default function BookForm({ onAdd }) {
  const [form, setForm] = useState({
    title: "",
    author: "",
    publicationDate: "",
    publisher: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onAdd(form);
    setForm({ title: "", author: "", publicationDate: "", publisher: "" });
  };

  return (
    <div className="card">
      <h2>Add New Book</h2>

      <form onSubmit={handleSubmit}>

        <label>Title</label>
        <input name="title" value={form.title} onChange={handleChange} />

        <label>Author</label>
        <input name="author" value={form.author} onChange={handleChange} />

        <label>Publication Date (YYYY-MM-DD)</label>
        <input name="publicationDate" value={form.publicationDate} onChange={handleChange} />

        <label>Publisher</label>
        <input name="publisher" value={form.publisher} onChange={handleChange} />

        <button type="submit" className="btn">+ Add Book</button>
      </form>
    </div>
  );
}
