import { useState } from "react"

const ListingCard = ({purchase})=>{
    const [currentImg,setCurrentImg] = useState(0)
    const getCurrentImage = ()=>{
        try{
            console.log("image:",purchase?.images?.[currentImg])
            return URL.createObjectURL(purchase?.images?.[currentImg]||"")

        }catch(err){
          console.log(err)
          return ""
        }
    }
    return (
        <div className="shadow-lg rounded-lg w-[100%] h-[100%] border border-zinc-100 p-4">
           <p className="text-xl font-semibold text-orange-500">{purchase.name}</p>
           <div className="w-[100%] h-[100%] flex">
            <div className="w-[50%] h-[80%] flex flex-col items-center justify-center gap-2 border-r border-dashed border-zinc-300">
                <div className="w-[50%] h-[70%] overflow-hidden border rounded-lg border-zinc-200 shadow">
                <img className="w-[100%]" src={getCurrentImage()} alt="" />
                </div>
                <div className="flex w-[100%] p-2 px-4 justify-around">
                    <button onClick={()=>setCurrentImg((prev)=>((prev-1+purchase?.images?.length-1)%purchase?.images?.length))} className={`p-1 px-2 text-white text-sm bg-orange-400 rounded shadow`}>{"<"}</button>
                    <button onClick={()=>setCurrentImg((prev)=>(prev+1)%purchase?.images?.length)} className={`p-1 px-2 text-white text-sm bg-orange-400 rounded shadow`}>{">"}</button>
                </div>
            </div>
            <div className="p-2 w-[50%]">
                <p className="font-semibold">Name: <span className="font-normal">{purchase.name||""}</span></p>
                <p className="font-semibold">Brand: <span className="font-normal">{purchase.brand||""}</span></p>
                <p className="font-semibold">Category: <span className="font-normal">{purchase.category||""}</span></p>
                <p className="font-semibold">Purchase Date: <span className="font-normal">{purchase.purchaseDate||""}</span></p>
                <p className="font-semibold">Warranty: <span className="font-normal">{purchase.warrantyExpiry||"No Warranty"}</span></p>
                <p className="font-light text-sm text-end w-[100%] py-3">-{purchase.createdAt}</p>

            </div>
            </div> 
        </div>
    )
}

export default ListingCard;