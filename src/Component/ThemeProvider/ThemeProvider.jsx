import React from "react";
import { useState } from "react";
import ThemeContext from "../ContextFile/ThemeContext";




    function ThemeProvider({children}){
        const[isDark , setIsDrak] = useState(false);

        const toggleTheme = () => setIsDrak((prev)=>!prev);

        
    
    return(
        <ThemeContext.Provider value={{isDark,toggleTheme}}> 
            {children}
        </ThemeContext.Provider>
        
    );
};

export default ThemeProvider;