import { useContext } from "react";
import { Themecontext } from "./themecontent";

export function Usetheme () {
    const [isdark , setisdark] = useContext(Themecontext)

    return [isdark , setisdark]
}