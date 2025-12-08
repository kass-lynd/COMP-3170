import { useState } from "react";
import Footer from "./components/Footer";
import AppHeader from "./components/AppHeader";
import Main from "./components/Main";
import Product from "./components/Product";
import AddButton from "./components/AddButton";
import AddBookModal from "./components/AddBookModal";

import books from "../data/books.json";

function App() {
    const [bookList, setBookList] = useState(books);
    const [selectedBook, setSelectedBook] = useState(null);
    const [showModal, setShowModal] = useState(false);

    function handleRemoveBook(index) {
        setBookList(bookList.filter((_, i) => i !== index));
        setSelectedBook(null);
    }

    function handleSelectBook(index) {
        if (selectedBook === index) {
            setSelectedBook(null);
        } else {
            setSelectedBook(index);
        }
    }

    function handleOpenModal() {
        setShowModal(true);
    }

    function handleCloseModal() {
        setShowModal(false);
    }

    function renderProduct(book, index) {
        const isSelected = selectedBook === index;
        return (
            <Product
                key={index}
                image={book.image}
                name={book.title}
                price={book.price}
                isbn={book.isbn13}
                url={book.url}
                isSelected={isSelected}
                onSelect={() => handleSelectBook(index)}
                onRemove={() => handleRemoveBook(index)}
            />
        );
    }

    return (
        <div className='app'>
            <section id='content'>
                <AppHeader />
                <Main>
                    {bookList.map(renderProduct)}
                    <AddButton onClick={handleOpenModal} />
                </Main>
            </section>
            <Footer />
            {showModal && <AddBookModal onClose={handleCloseModal} />}
        </div>
    );
}

export default App;
