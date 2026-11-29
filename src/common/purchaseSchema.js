export const purchaseSchema = [
    {
        key:"id",
        displayName:"Id",
        type:"number",
        viewOnly:true,
        isRequired:false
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
        key:"purchaseDate",
        displayName:"Purchase Date",
        type:"date",
        viewOnly:false,
        isRequired:true
    },
    {
        kry:"warrantyExpiry",
        displayName:"Warranty Expiry",
        type:"date",
        viewOnly:false,
        isRequired:true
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