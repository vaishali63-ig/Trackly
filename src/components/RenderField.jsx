const RenderField = ({field})=>{
            switch (field.type) {
                case "string":
                    return <div className="w-[90%] lg:w-[45%] ">
                         <label className="font-semibold" htmlFor={field.key}>{field.displayName}</label>
                         <input id={field.key} className="w-[100%] p-2 border border-zinc 200 rounded-lg shadow" placeholder={field?.placeholder??field?.displayName??""} type="text" />
                    </div>
                case "number":
                    return <div className="w-[90%] lg:w-[45%] ">
                         <label className="font-semibold" htmlFor={field.key}>{field.displayName}</label>
                        <input id={field.key} className="w-[100%] p-2 border border-zinc 200 rounded-lg shadow" placeholder={field?.placeholder??field?.displayName??""} type="number" />
                    </div>
                case "date":
                    return <div className="w-[90%] lg:w-[45%] ">
                        <label className="font-semibold" htmlFor={field.key}>{field.displayName}</label>
                        <input className="w-[100%] p-2 border border-zinc 200 rounded-lg shadow" placeholder={field?.placeholder??field?.displayName??""} type="date" id={field.key} />
                    </div>
                default:
                    return null;
            }
        }

export default RenderField;