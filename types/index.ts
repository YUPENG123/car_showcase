import React, { MouseEventHandler } from "react";

export interface CustomButtonProps {
    btnType?: "button" | "submit";
    title: string;
    containerStyles?: string;
    handleClick?: MouseEventHandler<HTMLButtonElement>;
}

export interface SearchManuFacturerProps {
    manufacturer:string;
    setManuFacturer:(manufacturer:string)=>void;
}