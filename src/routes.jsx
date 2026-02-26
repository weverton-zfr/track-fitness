import { BrowserRouter, Route, Routes } from "react-router-dom"

import App from "App"
import Achivements from "pages/Achivements"
import Home from "pages/Home"
import Settings from "pages/Settings"
import Statistics from "pages/Statistics"

const AppRoutes = () => {
    return(
        <BrowserRouter>
            <Routes>
                <Route path='/' element={<App/>}>
                    <Route index element={<Home/>}/>
                    <Route path='/achivements' element={<Achivements/>}/>
                    <Route path='/settings' element={<Settings/>}/>
                    <Route path='/statistics' element={<Statistics/>}/>
                </Route>
            </Routes>
        </BrowserRouter>
    )
}

export default AppRoutes