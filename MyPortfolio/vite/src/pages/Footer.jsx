import { G} from "../assets/ContactSection/ContactImage"
import { Gi } from "../assets/ContactSection/ContactImage"
import { In } from "../assets/ContactSection/ContactImage"

const Footer=()=>{
    return(
        <div className="max-w-[100%] py-10 bg-[#15041d]">
<div className="w-[90%] md:w-[85%] mx-auto grid grid-cols-1">
<div className="flex flex-col items-center justify-center gap-4">
        <h1 className="text-white text-[18px] font-[600]">© 2026 VASANTHA KUMAR</h1>
    <h1 className="text-white text-[18px] font-[600]">All Rights Reserved.</h1>
    <h1 className="text-white text-[18px] font-[600]">Terms of Use Privacy Policy</h1>
     <h1 className="text-white text-[18px] font-[600]">Designed & Built With ❤ By <spand className="text-[#AF4CDD] text-[22px] font-[600]">Vasanth</spand></h1>

    <div className="flex items-center gap-4">
      <a href="mailto:vasanth1234580@gmail.com">
        <img src={G} alt="Gmail" className="w-10 h-10" />
      </a>
    
      <a href="https://github.com/Kvasanth060901" target="_blank">
        <img src={Gi} alt="GitHub" className="w-10 h-10" />
      </a>
    
      <a href="https://www.instagram.com/__vasanth_kd_official_/" target="_blank">
        <img src={In} alt="Instagram" className="w-10 h-10" />
      </a>

    </div>
</div>
</div>
        </div>
    )
}
export default Footer