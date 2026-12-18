import { createContext , useState } from "react";

export const Themecontext = createContext()

 export function Themeprovider ({children}) {
    const [isdark, setdark] = useState(JSON.parse(localStorage.getItem('isdarkmode')))

    return (
        <Themecontext.Provider value={[isdark, setdark]}>
            {children}
        </Themecontext.Provider>
    )
}