import { NavLink, useLocation } from "react-router"
import { SideBarOptions } from "../common/staticData"

const SideBar = ()=>{
    const pathname = useLocation().pathname
    return(
        <div className="h-[100%] w-[100%] border-r border-zinc-100 flex flex-col gap-2 p-4">
            {
                SideBarOptions.map((m)=>{
                    return <NavLink className={`p-2 text-lg font-semibold rounded-lg ${pathname==m.page?"bg-orange-400 text-white":"text-orange-500 border border-orange-200 hover:bg-orange-100"}` } to={m.page} key={m.id}>{m.title}</NavLink>
                })
            }
        </div>
    )
}

export default SideBar