import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import AddNew from "./AddNew.jsx";

createRoot(document.getElementById("root")).render(
    <StrictMode>
        <div className='bookList'>
            <h1 className='title'>BOOK CATALOG</h1>
            <div className='line'> </div>
            <div className='books'>
                <App
                    img='https://dynamic.indigoimages.ca/v1/books/books/1646091345/1.jpg?width=810&maxHeight=810&quality=85'
                    title='The Apothecary Diaries 08 (manga)'
                    author='Natsu Hyuuga, Nekokurage Nekokurage'
                    link='https://www.indigo.ca/en-ca/the-apothecary-diaries-08-manga/9781646091348.html'
                />
                <App
                    img='https://dynamic.indigoimages.ca/v1/books/books/1646091205/1.jpg?width=810&maxHeight=810&quality=85'
                    title='The Apothecary Diaries 07 (manga)'
                    author='Natsu Hyuuga, Nekokurage Nekokurage'
                    link='https://www.indigo.ca/en-ca/the-apothecary-diaries-07-manga/9781646091201.html'
                />
                <AddNew />
            </div>
            <footer className='footer'>
                <p>@Wing Yan Sophia Wan, 2025 </p>
            </footer>
        </div>
    </StrictMode>
);
