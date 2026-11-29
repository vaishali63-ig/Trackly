export const purchaseSchema = [
    {
        key:"id",
        displayName:"Id",
        type:"number",
        viewOnly:true,
        isRequired:false
    },
    {
        key:"name",
        displayName:"Name",
        type:"string",
        viewOnly:false,
        isRequired:true,
        placeholder: "Enter name of product like: T.V., Phone etc."
    },
    {
        key:"category",
        displayName:"Category",
        type:"string",
        viewOnly:false,
        placeholder:"Enter Purchase Category ex. electronics or gadget etc",
        isRequired:true
    },
    {
        key:"brand",
        displayName:"Brand",
        type:"string",
        viewOnly:false,
        placeholder:"Enter Brand ex. apple, samsung etc.",
        isRequired:true
    },
    {
        key:"price",
        displayName:"Price",
        type:"number",
        viewOnly:false,
        isRequired:true
    },
    {
        key:"summary",
        displayName: "Summary",
        type:"textArea",
        viewOnly:false,
        isRequired:true,
        placeholder:"Write a sort note that is importent or to remember something special"
    },
    {
        key:"purchaseDate",
        displayName:"Purchase Date",
        type:"date",
        viewOnly:false,
        isRequired:true
    },
    {
        key:"warrantyExpiry",
        displayName:"Warranty Expiry",
        type:"date",
        viewOnly:false,
        isRequired:false
    },
    {
        key:"images",
        displayName:"Images",
        type: "imageArray",
        viewOnly:false,
        isRequired:true,
        maxArrayLength:5
    }
]