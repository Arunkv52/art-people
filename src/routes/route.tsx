import { BrowserRouter, Route, Routes } from "react-router"
import Home from "../pages/Home"

import Contact from '../pages/Contact'




const route = () => {
  return (
    <>
       <BrowserRouter>
        <Routes>
            <Route path="/" element={<Home />}/>
            <Route path="/contact" element={<Contact />} />
        </Routes>
       </BrowserRouter>
    </>
  )
}

export default route