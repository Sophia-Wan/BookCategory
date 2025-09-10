import { useState } from "react";
import "./App.css";

function App(details) {
    return (
        <div className='listings'>
            <img>{details.img}</img>
            <h4>{details.title}</h4>
            <p>{details.author}</p>
            <a href={details.link}>{details.label}</a>
        </div>
    );
}

export default App;
