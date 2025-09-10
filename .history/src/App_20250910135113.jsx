import { useState } from "react";
import "./App.css";

import cover from "./bookCover";

function App() {
    return (
        <div className='listings'>
            {cover((title = ""), (author = ""), (img = ""))}
        </div>
    );
}

export default App;
