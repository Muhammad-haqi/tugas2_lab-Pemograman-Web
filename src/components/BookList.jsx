import { FaEdit, FaTrash } from "react-icons/fa";

export default function BookList({ books, onEdit, onDelete }) {
  return (
    <div className="card">
      <h2>Your Books</h2>

      {books.length === 0 ? (
        <p>No books yet</p>
      ) : (
        <table className="book-table">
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
            {books.map((book, index) => (
              <tr key={index}>
                <td className="bold-title">{book.title}</td>
                <td>{book.author}</td>
                <td>{book.date}</td>
                <td>{book.publisher}</td>
                <td className="actions">
                  <FaEdit
                    className="edit-icon"
                    onClick={() => onEdit(index)}
                  />
                  <FaTrash
                    className="delete-icon"
                    onClick={() => onDelete(index)}
                  />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
