import logo from "../assets/images/logo.jfif"

const NavBar = ()=>{
    return(
        <div className="border-b border-zinc-100 h-[100%] w-[100%] px-5 flex justify-between items-center">
        <div className="h-[100%] flex gap-2 items-center">
            <img className="h-[80%] rounded-lg" src={logo} alt="" />
            <p className="font-semibold text-lg text-orange-500 ">Trackly</p>
        </div>
        </div>
    )
}

export default NavBar;