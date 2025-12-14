import { useState, useEffect } from "react";
import Footer from "./components/Footer";
import AppHeader from "./components/AppHeader";
import Main from "./components/Main";
import Product from "./components/Product";
import AddControls from "./components/AddControls";
import AddModal from "./components/AddModal";

import booksData from "../data/books.json";

function App() {
    const [books, setBooks] = useState(() => {
        try {
            const raw = localStorage.getItem("books");
            if (raw) return JSON.parse(raw);
        } catch (e) {
            // ignore
        }
        return booksData.map((b) => ({ ...b }));
    });
    const [selected, setSelected] = useState([]);
    const [showModal, setShowModal] = useState(false);
    const [editBook, setEditBook] = useState(null);
    const [filterAuthor, setFilterAuthor] = useState("all");

    useEffect(() => {
        try {
            localStorage.setItem("books", JSON.stringify(books));
        } catch (e) {
            // ignore
        }
    }, [books]);

    function renderProduct(book) {
        return (
            <Product
                key={book.isbn13}
                image={book.image}
                name={book.title}
                author={book.author}
                price={book.price}
                isbn={book.isbn13}
                url={book.url}
                onToggleSelect={toggleSelect}
                selected={selected.includes(book.isbn13)}
            />
        );
    }

    function toggleSelect(isbn) {
        setSelected((prev) => {
            // Exclusive selection: selecting an item selects only that item;
            // selecting the already-selected item clears the selection.
            if (prev.includes(isbn)) return [];
            return [isbn];
        });
    }

    function addBook(book) {
        setBooks((prev) => [...prev, { ...book }]);
    }

    function updateBook(updated) {
        // use editBook's original isbn13 to find record (if available)
        const originalIsbn = editBook?.isbn13;
        setBooks((prev) =>
            prev.map((b) => (originalIsbn && b.isbn13 === originalIsbn ? { ...b, ...updated } : b))
        );
        setEditBook(null);
        setSelected([]);
        setShowModal(false);
    }

    function deleteSelected() {
        setBooks((prev) => prev.filter((b) => !selected.includes(b.isbn13)));
        setSelected([]);
    }

    function updateSelected() {
        if (selected.length !== 1) return;
        const isbn = selected[0];
        const book = books.find((b) => b.isbn13 === isbn);
        if (!book) return;
        setEditBook(book);
        setShowModal(true);
    }

    return (
        <div className="app">
            <section id="content">
                <AppHeader />

                <div className="filter-row" style={{ padding: '0 2em' }}>
                    <label>
                        Filter by author initial:
                        <select value={filterAuthor} onChange={(e) => setFilterAuthor(e.target.value)} style={{ marginLeft: '0.5rem' }}>
                            <option value="all">All</option>
                            {Array.from({ length: 26 }).map((_, i) => String.fromCharCode(65 + i)).map((letter) => (
                                <option key={letter} value={letter}>{letter}</option>
                            ))}
                        </select>
                    </label>
                    <button type="button" onClick={() => setFilterAuthor('all')} style={{ marginLeft: '1rem' }}>
                        Clear
                    </button>
                </div>

                <Main>
                    {books.filter((b) => {
                        if (filterAuthor === 'all') return true;
                        const a = (b.author || 'Unknown author').trim();
                        return a[0].toUpperCase() === filterAuthor;
                    }).map(renderProduct)}
                    <AddControls onOpenModal={() => { setEditBook(null); setShowModal(true); }} onDeleteSelected={deleteSelected} onUpdateSelected={updateSelected} />
                </Main>
            </section>
            <Footer />
            {showModal && (
                <AddModal
                    onClose={() => {
                        setShowModal(false);
                        setEditBook(null);
                    }}
                    onAdd={addBook}
                    initialData={editBook}
                    onUpdate={updateBook}
                />
            )}
        </div>
    );
}

export default App;
