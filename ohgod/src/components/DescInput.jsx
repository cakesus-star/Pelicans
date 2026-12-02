import React from "react";
import "./DescInput.css" 

const DescInput = ({...props}) => {
    return(
        <textarea className="DescriptionIn" {...props}
        rows = {props.rows || 4}/>
    )
}

export default DescInput;