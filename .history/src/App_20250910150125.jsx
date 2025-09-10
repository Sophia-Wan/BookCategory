import { useState } from "react";
import "./App.css";

function App() {
    return (
        <div className='listings'>
            {cover((title = ""), (author = ""), (img = ""))}
        </div>
    );
}

export default App;
