import React, { createContext } from "react";



    const ThemContext = createContext({
        isDark:false,
        toggleTheme:()=>{}
    });
    
    export default ThemContext;
