import { useState } from "react";
import { purchaseSchema } from "../common/purchaseSchema";
import RenderField from "../components/RenderField";

const CreateTracking = ()=>{
    const [purchase,setPurchase] = useState({})
    const handleSubmit = (e)=>{
        e.preventDefault();
    }
    return(
        <div className="p-4 h-[100%] w-[100%] overflow-y-auto">
            <p className="text-center w-[100%] p-2 text-orange-500 text-lg font-semibold">Create New Tracking</p>
            <form onSubmit={(e)=>{handleSubmit(e)}} className="w-[100%] h-[100%]">
                <div className="w-[100%] flex gap-4 flex-wrap justify-around lg:justify-between px-5">
                {
                    purchaseSchema?.filter((field)=>!field.viewOnly).map((field,idx)=>{
                        return <RenderField purchase={purchase} setPurchase={setPurchase}  key={idx} field={field}/>
                    })
                }
                </div>
            <div className="p-5 flex justify-center lg:justify-end gap-4">
            <button type="submit" className="cursor-pointer p-2 text-lg text-white bg-orange-500 font-semibold border border-zinc-100 shadow rounded-lg">CREATE</button>
            </div>
            </form>
        </div>
    )
}

export default CreateTracking;