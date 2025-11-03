import React from "react";
import ThemeProvider from "../ThemeProvider/ThemeProvider";
import { useContext } from "react";
import ThemeContext from "../ContextFile/ThemeContext";
const ThemeButton = () =>{
    const{isDark,toggleTheme} = useContext(ThemeContext);

    return (
    <div className="flex justify-center items-center text-9xl font-extrabold border-8 mt-60">  
        <button
        onClick={toggleTheme}
        style={{
            backgroundColor: isDark ? "black" : "white",
            color: isDark ? "white" : "black",
            padding: "10px 20px",
        }}
        >
        {isDark ? "Dark Mode" : "Light Mode"}
        </button>
    </div>  
  );
}

export default ThemeButton;