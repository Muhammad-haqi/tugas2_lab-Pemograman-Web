import { useState } from "react";
import BookForm from "../components/BookForm";
import BookList from "../components/BookList";

export default function Home() {
  const [books, setBooks] = useState([]);

  const addBook = (book) => {
    setBooks([...books, { ...book, id: Date.now() }]);
  };

  const updateBook = (id, updated) => {
    setBooks(books.map((b) => (b.id === id ? updated : b)));
  };

  const deleteBook = (id) => {
    setBooks(books.filter((b) => b.id !== id));
  };

  return (
    <div className="container">
      <div className="left-section">
        <BookForm onAdd={addBook} />
      </div>

      <div className="right-section">
        <BookList books={books} onDelete={deleteBook} onUpdate={updateBook} />
      </div>
    </div>
  );
}
