"use client"

import Link from "next/link";
import { ReactNode } from "react";
import style from "./ActiveLink.module.css";
import { usePathname } from "next/navigation";

interface Props {
    path: string;
    text: string;
    icon?: ReactNode; 
}

export const ActiveLink = ({ path, text, icon }: Props ) => {

    const pathName = usePathname(); 


    return (
        <Link 
        className={ `${ style.link } ${ (pathName === path )  && style['active-link'] } flex gap-1 items-center` }
        href={ path }>
            {icon && <span className="mr-2">{icon}</span>} {text}
        </Link>
    
    )
}