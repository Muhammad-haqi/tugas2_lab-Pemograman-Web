import { useParams, useLocation } from "react-router-dom";

export default function BookDetail() {
  const { id } = useParams();
  const location = useLocation();
  const book = location.state;

  if (!book) return <h2>Book not found</h2>;

  return (
    <div className="detail-container">
      <h1>{book.title}</h1>
      <p><b>Author:</b> {book.author}</p>
      <p><b>Publisher:</b> {book.publisher}</p>
      <p><b>Publication Date:</b> {book.publicationDate}</p>
      <p><b>ID:</b> {id}</p>
    </div>
  );
}
