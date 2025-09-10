import { useState } from "react";
import "./App.css";

function App(details) {
    return (
        <div className='App'>
            <div className='bookdetails'>
                <div className='listings'>
                    <img src='https://dynamic.indigoimages.ca/v1/books/books/1646091345/1.jpg?width=810&maxHeight=810&quality=85' />
                </div>
                <div className='details'>
                    <h4>{details.title}</h4>
                    <p>By: {details.author}</p>
                </div>
                <div className='link'>
                    <a
                        href='https://www.indigo.ca/en-ca/the-apothecary-diaries-08-manga/9781646091348.html'
                        target='_blank'>
                        Learn More!
                    </a>
                </div>
            </div>
        </div>
    );
}

export default App;
