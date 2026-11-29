import { useEffect, useState } from "react"
import { getAllTracking } from "../database/trackService";
import { NavLink } from "react-router";
import ListingCard from "../components/ListingCard";

const ListingPage = ()=>{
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
            <div className="flex flex-wrap justify-between lg:justify-around gap-4">
                {
                    AllPurchases.map((p)=>{
                        return(
                          <NavLink className="w-[100%] lg:w-[45%] h-[20rem] lg:h-[14rem]" >
                            <ListingCard purchase={p}/>
                          </NavLink>
                        )
                    })
                }
            </div>
        </div>
    )
}

export default ListingPage
