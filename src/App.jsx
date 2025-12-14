import { useState } from "react";
import Footer from "./components/Footer";
import AppHeader from "./components/AppHeader";
import Main from "./components/Main";
import Product from "./components/Product";
import AddControls from "./components/AddControls";
import AddModal from "./components/AddModal";

import booksData from "../data/books.json";

function App() {
    const [books, setBooks] = useState(() => booksData.map((b) => ({ ...b })));
    const [selected, setSelected] = useState([]);
    const [showModal, setShowModal] = useState(false);

    function renderProduct(book) {
        return (
            <Product
                key={book.isbn13}
                image={book.image}
                name={book.title}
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

    function deleteSelected() {
        setBooks((prev) => prev.filter((b) => !selected.includes(b.isbn13)));
        setSelected([]);
    }

    function updateSelected() {
        // no-op per assignment
        return;
    }

    return (
        <div className="app">
            <section id="content">
                <AppHeader />
                <Main>
                    {books.map(renderProduct)}
                    <AddControls onOpenModal={() => setShowModal(true)} onDeleteSelected={deleteSelected} onUpdateSelected={updateSelected} />
                </Main>
            </section>
            <Footer />
            {showModal && <AddModal onClose={() => setShowModal(false)} onAdd={addBook} />}
        </div>
    );
}

export default App;
