import { createBrowserRouter } from "react-router-dom"
import Home from "../HomePage/Home"
import Applayout from "../layout/Applayout"
import About from "../pages/About"
import Contact from "../pages/contact/Contact"
import MyProjects from "../pages/MyProjects"
import Skills from "../pages/Skills"

const Router=createBrowserRouter([{
path:"/",
element:<Applayout/>,
children:[{
  path:"/",
  element:<Home/>
},{
  path:"About",
  element:<About/>
},{
  path:"Skills",
  element:<Skills/>
},{
  path:"Projects",
  element:<MyProjects/>
},{
  path:"Contact",
  element:<Contact/>
}]
}])
export default Router