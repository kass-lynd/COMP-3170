import { useState } from "react";
import Footer from "./components/Footer";
import AppHeader from "./components/AppHeader";
import Main from "./components/Main";
import Product from "./components/Product";
import AddButton from "./components/AddButton";
import AddModal from "./components/AddModal";

import booksData from "../data/books.json";

function App() {
    const [books, setBooks] = useState(booksData);
    const [selected, setSelected] = useState([]);
    const [showModal, setShowModal] = useState(false);

    function renderProduct(book, index) {
        const id = book.isbn13;
        return (
            <Product
                key={id || index}
                image={book.image}
                name={book.title}
                price={book.price}
                isbn={book.isbn13}
                url={book.url}
                onRemove={removeBook}
                onToggleSelect={toggleSelect}
                selected={selected.includes(book.isbn13)}
            />
        );
    }

    function removeBook(isbn) {
        setBooks((prev) => prev.filter((b) => b.isbn13 !== isbn));
        setSelected((prev) => prev.filter((s) => s !== isbn));
    }

    function toggleSelect(isbn) {
        setSelected((prev) => (prev.includes(isbn) ? prev.filter((s) => s !== isbn) : [...prev, isbn]));
    }

    return (
        <div className='app'>
            <section id='content'>
                <AppHeader />
                <Main>
                    {books.map(renderProduct)}
                    <AddButton onClick={() => setShowModal(true)} />
                </Main>
            </section>
            <Footer />
            {showModal && <AddModal onClose={() => setShowModal(false)} />}
        </div>
    );
}

function App() {
    return (
        <div className='app'>
            <section id='content'>
                <AppHeader />
                <Main>
                    {books.map(renderProduct)}
                    <AddButton />
                </Main>
            </section>
            <Footer />
        </div>
    );
}

export default App;
