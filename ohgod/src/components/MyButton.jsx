import React from "react";
import { Children } from "react";
import "./MyButton.css";

const MyButton = ({children, className = "", ...props}) => {
    return(
        <button {...props} 
        className={'MyBin ${className}'}>
                {children}
        </button>
    )
}

export default MyButton;
