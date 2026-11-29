import { useRef } from "react"

const RenderField = ({field,purchase,setPurchase})=>{
      const fileUploadRef = useRef(null)

      const handleFileInputClick = ()=>{
        fileUploadRef.current?.click();
      }

      const handleRemoveImage = (idx)=>{
        const files = purchase[field.key].filter((img,i)=>idx!=i)
        setPurchase((prev)=>{
            return{
                ...prev,
                [field.key]:files
            }
        })
      }

      const getImageUrl = (img)=>{
        try{
          return URL.createObjectURL(img)
        }catch(err){
            console.log(err)
        }
      }

      const handleOnChange = (e)=>{
         if (field.type=="imageArray"){
            const files = e.target?.files?Array.from(e.target.files):[]
            if(files.length>field.maxArrayLength){
                alert(`maximum ${field.maxArrayLength} ${files.length==1?"file":"files"} allowed`)
                return;
            }
            setPurchase((prev)=>{return{
                ...prev,
                [field.key]:files
            }})
         }else{
            setPurchase((prev)=>{
                return{
                    ...prev,
                    [field.key]:e.target?.value||""
                }
            })
         }
      }

            switch (field.type) {
                case "string":
                    return <div className="w-[90%] lg:w-[45%] ">
                         <label className="font-semibold" htmlFor={field.key}>{field.displayName}</label>
                         <input value={purchase[field.key]} onChange={(e)=>handleOnChange(e)} required = {field.isRequired} id={field.key} className="w-[100%] p-2 border border-zinc 200 rounded-lg shadow" placeholder={field?.placeholder??field?.displayName??""} type="text" />
                    </div>
                case "number":
                    return <div className="w-[90%] lg:w-[45%] ">
                         <label className="font-semibold" htmlFor={field.key}>{field.displayName}</label>
                        <input value={purchase[field.key]} onChange={(e)=>handleOnChange(e)} required={field.isRequired} id={field.key} className="w-[100%] p-2 border border-zinc 200 rounded-lg shadow" placeholder={field?.placeholder??field?.displayName??""} type="number" />
                    </div>
                case "date":
                    return <div className="w-[90%] lg:w-[45%] ">
                        <label className="font-semibold" htmlFor={field.key}>{field.displayName}</label>
                        <input min={field.key=="warrantyExpiry"?purchase.purchaseDate:""} value={purchase[field.key]} onChange={(e)=>handleOnChange(e)} required={field.isRequired} className="w-[100%] p-2 border border-zinc 200 rounded-lg shadow" placeholder={field?.placeholder??field?.displayName??""} type="date" id={field.key} />
                    </div>
                case "textArea":
                    return <div className="w-[100%]">
                        <label className="font-semibold" htmlFor={field.key}>{field.displayName}</label>
                        <textarea value={purchase[field.key]} onChange={(e)=>handleOnChange(e)} required={field.isRequired} className="w-[100%] p-4 border border-zinc 200 rounded-lg shadow" placeholder={field?.placeholder??field?.displayName??""} type="date" id={field.key}></textarea>
                    </div>
                case "imageArray":
                    return <div className="w-[100%] py-2">
                        <div className="h-[4rem]">
                        <label onClick={()=>handleFileInputClick()} className="cursor-pointer border-2 border-orange-500 text-orange-500 text-lg font-semibold rounded-lg shadow hover:bg-orange-50 p-2" htmlFor={field.key}>Choose Files</label>
                        <input onChange={(e)=>handleOnChange(e)} accept="image/*" multiple ref={fileUploadRef} id={field.key} className="hidden" type="file" />
                        </div>
                        <div className="flex flex-wrap gap-4 justify-center w-[100%]">
                            {
                                purchase?.[field.key]?.map((img,idx)=>{
                                    return <div key={idx} className="h-[12rem] w-[10rem] border rounded-lg overflow-hidden">
                                        <img className="h-[10rem] w-[10rem]" src={getImageUrl(img)} alt="" />
                                        <button type="button" onClick={()=>handleRemoveImage(idx)} className="text-red-500 text-lg font-semibold text-center w-[100%] cursor-pointer">Remove</button>
                                    </div>
                                })
                            }
                        </div>
                    </div>
                default:
                    return null;
            }
        }

export default RenderField;