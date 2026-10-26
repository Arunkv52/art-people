import { BrowserRouter, Route, Routes } from "react-router"
import Home from "../pages/Home"
import Company from "../pages/Company"
import Resources from "../pages/Resources"
import Services from "../pages/Services"
import Contact from '../pages/Contact'




const route = () => {
  return (
    <>
       <BrowserRouter>
        <Routes>
            <Route path="/" element={<Home />}/>
            <Route path="/company" element={<Company />}/>
            <Route path="/resources" element={<Resources />}/>
            <Route path="/services" element={<Services />}/>
            <Route path="/contact" element={<Contact />} />
        </Routes>
       </BrowserRouter>
    </>
  )
}

export default route