import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";

createRoot(document.getElementById("root")).render(
    <StrictMode>
        <App
            img=''
            title='The Apothecary Diaries 08 (manga)'
            author='Natsu Hyuuga,Nekokurage Nekokurage'
            link='https://www.indigo.ca/en-ca/the-apothecary-diaries-08-manga/9781646091348.html'
            alt='Learn more!'
        />
    </StrictMode>
);
