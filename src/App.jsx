import Footer from "./components/Footer";
import AppHeader from "./components/AppHeader";
import Main from "./components/Main";
import Product from "./components/Product";
import AddButton from "./components/AddButton";

import books from "../data/books.json";

function renderProduct(book, index) {
    return (
        <Product
            key={index}
            image={book.image}
            name={book.title}
            price={book.price}
            isbn={book.isbn13}
            url={book.url}
        />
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
