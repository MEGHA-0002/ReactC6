import { useState } from "react";

function App() {
  const [books, setBooks] = useState([]);
  const [bookName, setBookName] = useState("");
  const [authorName, setAuthorName] = useState("");
  const [publishDate, setPublishDate] = useState("");
  const [search, setSearch] = useState("");

  const [editId, setEditId] = useState(null);
  const [editBookName, setEditBookName] = useState("");

  // Add Book
  const addBook = () => {
    if (bookName.trim() === "") return;

    const newBook = {
      id: books.length + 1,
      name: bookName,
      author: authorName,
      date: publishDate,
    };

    setBooks([...books, newBook]);
    setBookName("");
    setAuthorName("");
    setPublishDate("");
  };

  // Delete Book
  const deleteBook = (id) => {
    setBooks(books.filter((book) => book.id !== id));
  };

  // Save Edited Book
  const saveEdit = (id) => {
    if (editBookName.trim() === "") return;

    setBooks(
      books.map((book) =>
        book.id === id ? { ...book, name: editBookName } : book
      )
    );
    setEditId(null);
  };

  // Search Filter
  const filteredBooks = books.filter(
    (book) =>
      book.name.toLowerCase().includes(search.toLowerCase()) ||
      book.author.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div style={{ padding: "30px" }}>
      <h2>📚 Book List Management App</h2>

      {/* Add Book Form */}
      <div style={{ marginBottom: "20px" }}>
        <input
          type="text"
          placeholder="Book Name"
          value={bookName}
          onChange={(e) => setBookName(e.target.value)}
        />
        <input
          type="text"
          placeholder="Author Name"
          value={authorName}
          onChange={(e) => setAuthorName(e.target.value)}
        />
        <input
          type="date"
          value={publishDate}
          onChange={(e) => setPublishDate(e.target.value)}
        />
        <button onClick={addBook}>Add Book</button>
      </div>

      {/* Search */}
      <input
        type="text"
        placeholder="Search by book or author..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={{ marginBottom: "15px", width: "250px" }}
      />

      {/* Book Table */}
      <table border="1" cellPadding="10" cellSpacing="0" width="100%">
        <thead>
          <tr>
            <th>ID</th>
            <th>Book Name</th>
            <th>Author</th>
            <th>Publish Date</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {filteredBooks.length === 0 ? (
            <tr>
              <td colSpan="5" align="center">
                No books found
              </td>
            </tr>
          ) : (
            filteredBooks.map((book) => (
              <tr key={book.id}>
                <td>{book.id}</td>

                <td>
                  {editId === book.id ? (
                    <input
                      value={editBookName}
                      onChange={(e) => setEditBookName(e.target.value)}
                    />
                  ) : (
                    book.name
                  )}
                </td>

                <td>{book.author}</td>
                <td>{book.date}</td>

                <td>
                  {editId === book.id ? (
                    <>
                      <button onClick={() => saveEdit(book.id)}>Save</button>
                      <button onClick={() => setEditId(null)}>Cancel</button>
                    </>
                  ) : (
                    <>
                      <button
                        onClick={() => {
                          setEditId(book.id);
                          setEditBookName(book.name);
                        }}
                      >
                        Edit
                      </button>
                      <button onClick={() => deleteBook(book.id)}>
                        Delete
                      </button>
                    </>
                  )}
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}

export default App;
