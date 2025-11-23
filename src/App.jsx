import { useState } from "react";
import "./styles.css";

export default function App() {
  const [books, setBooks] = useState([]);

  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");
  const [date, setDate] = useState("");
  const [publisher, setPublisher] = useState("");

  const [editId, setEditId] = useState(null);

  const [detailBook, setDetailBook] = useState(null);

  const addBook = () => {
    if (!title || !author || !date || !publisher) {
      alert("Semua field harus diisi!");
      return;
    }

    if (editId !== null) {
      const updatedBooks = books.map((b) =>
        b.id === editId
          ? { ...b, title, author, date, publisher }
          : b
      );

      setBooks(updatedBooks);
      setEditId(null);
    } else {
      const newBook = {
        id: new Date().getTime(),
        title,
        author,
        date,
        publisher,
      };
      setBooks([...books, newBook]);
    }

    resetForm();
  };

  const resetForm = () => {
    setTitle("");
    setAuthor("");
    setDate("");
    setPublisher("");
  };

  const deleteBook = (id) => {
    setBooks(books.filter((b) => b.id !== id));
  };

  const editBook = (book) => {
    setEditId(book.id);
    setTitle(book.title);
    setAuthor(book.author);
    setDate(book.date);
    setPublisher(book.publisher);
  };

  const showDetail = (book) => {
    setDetailBook(book);
  };

  return (
    <div className="container">
      <h1>Book Manager</h1>
      <p>Manage your book collection</p>

      <div className="grid">
        
        {/* ADD BOOK */}
        <div className="card">
          <h2>{editId ? "Edit Book" : "Add New Book"}</h2>

          <input
            type="text"
            placeholder="Book title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />

          <input
            type="text"
            placeholder="Author name"
            value={author}
            onChange={(e) => setAuthor(e.target.value)}
          />

          <input
            type="text"
            placeholder="Publication date (YYYY-MM-DD)"
            value={date}
            onChange={(e) => setDate(e.target.value)}
          />

          <input
            type="text"
            placeholder="Publisher"
            value={publisher}
            onChange={(e) => setPublisher(e.target.value)}
          />

          <button onClick={addBook}>
            {editId ? "✔ Save Changes" : "+ Add Book"}
          </button>
        </div>

        {/* BOOK LIST */}
        <div className="card">
          <h2>Your Books</h2>

          {books.length === 0 ? (
            <p>No books yet</p>
          ) : (
            <table className="books-table">
              <thead>
                <tr>
                  <th>TITLE</th>
                  <th>AUTHOR</th>
                  <th>PUBLICATION DATE</th>
                  <th>PUBLISHER</th>
                  <th>ACTIONS</th>
                </tr>
              </thead>

              <tbody>
                {books.map((book) => (
                  <tr key={book.id}>
                    <td>{book.title}</td>
                    <td>{book.author}</td>
                    <td>{book.date}</td>
                    <td>{book.publisher}</td>
                    <td>
                      <div className="action-icons">

                        {/* DETAIL */}
                        <span
                          style={{ cursor: "pointer", marginRight: "10px" }}
                          onClick={() => showDetail(book)}
                        >
                          📘
                        </span>

                        {/* EDIT */}
                        <span
                          style={{ cursor: "pointer", marginRight: "10px" }}
                          onClick={() => editBook(book)}
                        >
                          ✏️
                        </span>

                        {/* DELETE */}
                        <span
                          style={{ cursor: "pointer" }}
                          onClick={() => deleteBook(book.id)}
                        >
                          🗑️
                        </span>

                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>

            </table>
          )}
        </div>
      </div>

      {detailBook && (
        <div className="modal-overlay">
          <div className="modal">
            <h2>📘 Book Detail</h2>

            <table className="detail-table">
              <tbody>
                <tr>
                  <th>Title</th>
                  <td>{detailBook.title}</td>
                </tr>
                <tr>
                  <th>Author</th>
                  <td>{detailBook.author}</td>
                </tr>
                <tr>
                  <th>Publication Date</th>
                  <td>{detailBook.date}</td>
                </tr>
                <tr>
                  <th>Publisher</th>
                  <td>{detailBook.publisher}</td>
                </tr>
              </tbody>
            </table>

            <button
              className="close-btn"
              onClick={() => setDetailBook(null)}
            >
              Close
            </button>
          </div>
        </div>
      )}

    </div>
  );
}
