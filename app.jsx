import Header from "./component/header"
import "./app.css"
import { Outlet } from "react-router-dom"
import {Themeprovider } from "./contents/themecontent"


const App = () => {
    return (
        <Themeprovider >
                <Header />
                <Outlet />
        </Themeprovider>
    )
}

export default App