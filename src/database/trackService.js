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

export const getAllTracking = async ()=>{
  try{
  return await db.purchases
   .orderBy("purchaseDate")
   .reverse()
   .toArray()
  }catch(err){
    console.log(err)
  }
}

// creating this for only development mode to clear invalide data
export const clearData = async ()=>{
  try{

    return await db.purchases.clear();

  }catch(err){
    console.log(err)
  }
}

export const updatTracking = async(data)=>{
  try{

  await db.purchases.update(data.id,{
    ...data
  })
}catch(err){
  console.log(err)
}
}
