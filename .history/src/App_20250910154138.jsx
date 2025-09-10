import { useState } from "react";
import "./App.css";

function App(details, link) {
    return (
        <div className='listings'>
            <img>{details.img}</img>
            <h4>{details.title}</h4>
            <p>{details.author}</p>
            <a
                href=https://www.indigo.ca/en-ca/the-apothecary-diaries-08-manga/9781646091348.html
                
                target='_blank'>
                Learn More!
            </a>
        </div>
    );
}

export default App;
