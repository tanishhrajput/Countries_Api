
import Search from "./search"
import Selectmenu from "./selectmenu"
import Countrylist from "./Countrieslist"
import { useContext, useEffect, useState } from "react"
import { Themecontext } from "../contents/themecontent";
import { Usetheme, usetheme } from "../contents/usetheme";

export default function Home() {
    const [query, setquery] = useState("");
    const [isdark] = Usetheme()
    return (
        <main className={`${isdark ? 'dark' : ''}`}>
            <div className="search-filter-container">
                < Search setQuery={setquery} />
                <Selectmenu setQuery={setquery}/>
            </div>
            <Countrylist query={query} />
        </main>

    )
}