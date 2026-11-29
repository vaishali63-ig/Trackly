import { useState } from "react";
import { purchaseSchema } from "../common/purchaseSchema";
import RenderField from "../components/RenderField";
import { createTracking } from "../database/trackService";
import { useNavigate } from "react-router";

const CreateTracking = ()=>{
    const navigate = useNavigate();
    const [purchase,setPurchase] = useState({
        purchaseDate: new Date().toLocaleDateString("en-CA")
    });
    const [response,setResponse] = useState({message:"",status:"",output:""})
    const handleSubmit = async (e)=>{
        e.preventDefault();
        if (!purchase.images?.length){
            alert("please input atliest 1 image")
            return;
        }
        try{
        console.log("data:",purchase)
          setResponse({status:"loading",message:"saving..."})
          await createTracking(purchase);
          setResponse({message:"saved successfully",status:"success"})
          setPurchase({})
          navigate("/")
        }catch(err){
            setResponse({message:`${err}`,status:"failed"})
        }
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
            {
                response?.status=="failed"&&<p className="py-2 text-red text-center">{response.message}</p>
            }
            {
                response?.status=="success"&&<p className="py-2 text-green text-center">{response.message}</p>
            }
            {
                response?.status=="loading"&&<p className="py-2 text-center">{response.message}</p>
            }
        </div>
    )
}

export default CreateTracking;