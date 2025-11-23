import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function BookItem({ book, onDelete, onUpdate }) {
  const [isEditing, setIsEditing] = useState(false);
  const [edit, setEdit] = useState(book);

  const navigate = useNavigate();

  const handleEdit = () => {
    onUpdate(book.id, edit);
    setIsEditing(false);
  };

  return (
    <div className="book-item">

      {isEditing ? (
        <div>
          <input value={edit.title} onChange={(e) => setEdit({ ...edit, title: e.target.value })} />
          <input value={edit.author} onChange={(e) => setEdit({ ...edit, author: e.target.value })} />
          <input value={edit.publicationDate} onChange={(e) => setEdit({ ...edit, publicationDate: e.target.value })} />
          <input value={edit.publisher} onChange={(e) => setEdit({ ...edit, publisher: e.target.value })} />

          <button onClick={handleEdit}>Save</button>
        </div>
      ) : (
        <div>
          <h3>{book.title}</h3>
          <p>{book.author}</p>

          <button onClick={() => navigate(`/book/${book.id}`, { state: book })}>
            Detail
          </button>

          <button onClick={() => setIsEditing(true)}>
            Edit
          </button>

          <button onClick={() => onDelete(book.id)}>
            Delete
          </button>
        </div>
      )}

    </div>
  );
}
