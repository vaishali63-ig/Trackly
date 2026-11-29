import { useState } from "react"
import { getAllTracking, updatTracking } from "../database/trackService"

const CardView = ({purchase,setSelectedCard,setAllPurchases})=>{
    const handleUpdate = async()=>{
        try{

            await updatTracking({
                ...purchase,
                warrantyExpiry:warranty
            })
          const allPurchases = await getAllTracking();
          setAllPurchases(allPurchases);
          setSelectedCard(null)
        }catch(err){
            console.log(err)
        }
    }
    const getImageUrl = (img)=>{
        try{

            return URL.createObjectURL(img)||""

        }catch(err){
            console.log(err)
        }
    }
    const [warranty,setWarranty] = useState(purchase.warrantyExpiry)
    const [currentImage,setCurrentImage] = useState(0)
    return (
        <div  className="fixed h-[100%] w-[100%] bg-black/50 inset-0 z-[50] flex justify-center items-center">

            <div className="w-[80%] h-[80%] bg-white rounded-lg shagow-lg border-zinc-200 flex p-4">

                <div className="w-[50%] h-[100%] border-r-2 border-orange-500 border-dashed flex flex-col items-center justify-center gap-4">
                    <div className="w-[90%] h-[80%] rounded-lg shadow-lg border border-zinc-200 flex justify-center items-center">
                        <img className="w-[70%]" src={getImageUrl(purchase?.images.filter((img,idx)=>idx==currentImage)?.[0])} alt="" />
                    </div>
                    <div className="flex gap-4 justify-center items-center">
                        {purchase?.images?.map((img,idx)=>{
                            return <div onClick={()=>setCurrentImage(idx)} className="cursor-pointer w-[2rem] h-[2rem]">
                                <img className="w-[100%] h-[100%]" src={getImageUrl(img)} alt="" />
                            </div>
                        })}
                    </div>

                </div>
                <div className="w-[50%] h-[100%] p-5">
                    <div className="w-[100%] flex justify-around px-5 items-center">
                    <p className="w-[100%] text-2xl font-semibold text-orange-500">{purchase.name}</p>
                    <button onClick={()=>setSelectedCard(null)} className="bg-red-500 text-white font-semibold p-2 cursor-pointer rounded-lg shadow-lg hover:bg-red-400">Close</button>
                    </div>
                    <div className="p-5 text-xl flex gap-2 flex-col border-2 border-zinc-100 shadow-lg transaction:transform ease-in-out duration-250 hover:scale-102 m-4 rounded-lg ">
                        <p className="font-semibold">Name: <span className="font-normal">{purchase.name||""}</span></p>
                        <p className="font-semibold">Brand: <span className="font-normal">{purchase.brand||""}</span></p>
                        <p className="font-semibold">Category: <span className="font-normal">{purchase.category||""}</span></p>
                        <p className="font-semibold">Purchase Date: <span className="font-normal">{purchase.purchaseDate||""}</span></p>
                        <p className="font-semibold">Warranty: <span className="font-normal">{purchase.warrantyExpiry||"No Warranty"}</span></p>
                        <p className="font-light text-sm text-end w-[100%] py-3">-{purchase.createdAt}</p>
                    </div>
                    <div className = "transaction:transform ease-in-out duration-250 hover:scale-101 m-4 p-4 rounded shadow text-justify h-[15%] overflow-y-auto">
                             {purchase?.summary||"summary not added"}
                    </div>
                    <div className="flex justify-around w-[100%] items-center p-4">
                           <input min={purchase.purchaseDate} id={purchase.id} value={warranty} onChange={(e)=>setWarranty(e.target.value)} type="date" className="w-[50%] border p-2 border-zinc-200 rounded-lg shadow" />
                           <button onClick={handleUpdate} className="text-white bg-orange-500 rounded-lg shadow-lg font-semibold text-lg cursor-pointer p-2 border border-zinc-200">Update Warranty</button>
                    </div>
                </div>

            </div>
            
        </div>
    )
}

export default CardView;
