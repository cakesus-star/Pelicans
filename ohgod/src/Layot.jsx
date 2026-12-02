import React from "react";
import "./Layout.css";
export default function Layout({ background, children }) {
    return (
        <div className="page">
            {background && <div className="page-bg">{background}</div>}
            <div className="page-content">{children}</div>
        </div>
    );
}