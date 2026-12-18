import { useContext, useState } from "react"
import { Themecontext } from "../contents/themecontent"

export default function Header() {
     const [isdark, setdark] = useContext(Themecontext)
    return (
        <header className={`header-container ${isdark ? 'dark' : ''}`}>
            <div className="header-content">
                <h2 className="title">
                    <a href="/">Where in the world?</a>
                </h2>
                <p className="theme-changer" onClick={()=> {
                    setdark(!isdark)
                    localStorage.setItem('isdarkmode', !isdark)
                }}>
                    <i className={`fa-solid fa-${isdark ? 'sun' : 'moon'} `}/>
                    &nbsp;&nbsp;{isdark ? 'Light' : 'Dark'} Mode
                </p>
            </div>
        </header>
    )
}



