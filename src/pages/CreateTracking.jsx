import { useState } from "react";
import { purchaseSchema } from "../common/purchaseSchema";
import RenderField from "../components/RenderField";

const CreateTracking = ()=>{
    const [purchase,setPurchase] = useState({
        name:"",
        category:"",
        brand:"",
        price:"",
        purchaseDate:"",
        WarrantyExpiry:"",
        images:[]
    })
    return(
        <div className="p-4">
            <p className="text-center w-[100%] p-2 text-orange-500 text-lg font-semibold">Create New Tracking</p>
            <form className="w-[100%] flex gap-4 flex-wrap justify-around lg:justify-between px-5">
                {
                    purchaseSchema?.filter((field)=>!field.viewOnly).map((field,idx)=>{
                        return <RenderField key={idx} field={field}/>
                    })
                }
            </form>
            <div className="p-5 flex justify-center lg:justify-end gap-4">
            <button className="p-2 text-lg text-white bg-orange-500 font-semibold border border-zinc-100 shadow rounded-lg">CREATE</button>
            </div>
        </div>
    )
}

export default CreateTracking;