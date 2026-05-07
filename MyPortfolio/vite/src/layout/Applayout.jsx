import { Outlet } from "react-router-dom"
import Header from "../pages/Header"
import Footer from "../pages/Footer"


const Applayout=()=>{
    return(
        <div className="bg-[#24132c] min-h-screen">
            <Header/>
<Outlet/>
           <Footer/>
        </div>
    )
}
export default Applayout