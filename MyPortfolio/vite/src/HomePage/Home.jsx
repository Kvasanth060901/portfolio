import About from "../pages/About"
import Contact from "../pages/contact/Contact"
import HeroSection from "../pages/HeroSection"
import MyProjects from "../pages/MyProjects"
import Skills from "../pages/Skills"

const Home=()=>{
  return(
    <div>
          <HeroSection/>
            <About/>
           <Skills/>
           <MyProjects/>
           <Contact/>
           
    </div>
  )
}
export default Home