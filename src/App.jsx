import Footer from "./components/Footer";
import AppHeader from "./components/AppHeader";
import Main from "./components/Main";
import Product from "./components/Product";
import AddButton from "./components/AddButton";

const products = [
    {
        name: "The Pragmatic Programmer",
        author: "David Thomas, Andrew Hunt",
        image: "https://itbook.store/img/books/9780135957059.png",
        price: "49.95",
        isbn: "1680502395",
    },
    {
        name: "Clean Code",
        author: "Robert C. Martin",
        image: "https://itbook.store/img/books/9780132350884.png",
        price: "54.99",
        isbn: "9780132350884",
    },
    {
        name: "Design Patterns",
        author: "Gang of Four",
        image: "https://itbook.store/img/books/9780201633610.png",
        price: "59.99",
        isbn: "9780201633610",
    },
    {
        name: "Refactoring",
        author: "Martin Fowler",
        image: "https://itbook.store/img/books/9780134757599.png",
        price: "47.99",
        isbn: "1492050734",
    },
    {
        name: "The Mythical Man-Month",
        author: "Frederick Brooks",
        image: "https://itbook.store/img/books/9780201835952.png",
        price: "39.99",
        isbn: "9780201835952",
    },
    {
        name: "Code Complete",
        author: "Steve McConnell",
        image: "https://itbook.store/img/books/9780735619678.png",
        price: "64.99",
        isbn: "9780735619678",
    },
];

function renderProduct(product, index) {
    return <Product {...product} key={index} />;
}

function App() {
    return (
        <div className='app'>
            <section id='content'>
                <AppHeader />
                <Main>
                    {products.map(renderProduct)}
                    <AddButton />
                </Main>
            </section>
            <Footer />
        </div>
    );
}

export default App;
