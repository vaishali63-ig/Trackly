import db from "./db"

export const createTracking = async (purchase)=>{
    try{
         return  await db.purchases.add({
             ...purchase,
             updatedAt: new Date().toDateString(),
             createdAt: new Date().toDateString()
           })
    }catch(err){
      console.log(err)
    }
}
