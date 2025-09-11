import { useState } from "react";
import "./App.css";

function App(details) {
    return (
        <div className='container'>
            <div className='bookdetails'>
                <div className='listings'>
                    <img src={details.img} />
                </div>
                <div className='details'>
                    <h4>{details.title}</h4>
                    <p>By: {details.author}</p>
                </div>
                <div className='link'>
                    <a
                        href={details.link}
                        target='_blank'>
                        Learn More!
                    </a>
                </div>
            </div>
        </div>
    );
}

export default App;
