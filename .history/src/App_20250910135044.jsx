import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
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
