import { useState } from "react";
import "./App.css";

function App(details) {
    return (
        <div className='listings'>
            <h4>{details.title}</h4>
            <p>{details.author}</p>
        </div>
    );
}

export default App;
