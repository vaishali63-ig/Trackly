import { useEffect, useState } from "react"
import { getAllTracking } from "../database/trackService";
import { NavLink } from "react-router";
import ListingCard from "../components/ListingCard";
import CardView from "../components/CardView";

const ListingPage = ()=>{
    const [selectedCard,setSelectedCard] = useState(null);
    const [AllPurchases,setAllPurchases] = useState([])
    const [response,setResponse] = useState({message:"",status:"",output:""})
    useEffect(()=>{
        const getAllPurchases = async()=>{
            try{
            setResponse({status:"loading",message:"finding data"})
            const data =  await getAllTracking();
            setAllPurchases([...data])
            setResponse({message:"",status:"success"})
            return data;
            }catch(err){
                setResponse({message:`${err}`, status:"failed"})
            }
        }
        getAllPurchases();
    },[])
    return(
        <div className="p-4 h-[100%] w-[100%] overflow-y-auto">
            {selectedCard&&<CardView setAllPurchases={setAllPurchases} setSelectedCard={setSelectedCard} purchase={AllPurchases?.filter((p)=>p.id==selectedCard)?.[0]||{}}/>}
            <div className="flex flex-wrap justify-between lg:justify-around gap-4">
                {
                    AllPurchases.map((p)=>{
                        return(
                          <NavLink onClick={()=>setSelectedCard(p.id)} className="w-[100%] lg:w-[45%] h-[20rem] lg:h-[17rem] transition:transform duration-250 ease-in-out  hover:scale-102" >
                            <ListingCard purchase={p}/>
                          </NavLink>
                        )
                    })
                }
                {
                    !AllPurchases?.length&&(
                        <div className="mt-8 rounded border-2 border-orange-500 border-dashed rounded-lg h-[100%] lg:w-[45%] h-[17rem] flex flex-col p-5 gap-2 justify-center items-center">
                            <p>No Purchases Found</p>
                            <NavLink className="w-[70%] p-2 bg-orange-500 rounded-lg hover:bg-orange-400 text-lg text-white border border-zinc-200 shadow" to="/create">Create Your First Purchase</NavLink>

                        </div>
                    )
                }
                
            </div>
            {
                response.status=="failed"&&<p className="text-red-500 text-center p-2">{response.message}</p>
            }
            {
                response.status=="loading"&&<p className="text-center p-2">{response.message}</p>
            }
        </div>
    )
}

export default ListingPage
