import { useState } from "react";
import "./App.css";

function App(details, link) {
    return (
        <div className='listings'>
            <img>{details.img}</img>
            <h4>{details.title}</h4>
            <p>{details.author}</p>
            <a
                href={link}
                target='_blank'>
                Learn More!
            </a>
        </div>
    );
}

export default App;
