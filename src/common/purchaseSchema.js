export const purchaseSchema = [
    {
        key:"id",
        displayName:"Id",
        type:"number",
        viewOnly:true,
    },
    {
        key:"category",
        displayName:"Category",
        type:"string",
        viewOnly:false,
        placeholder:"Enter Purchase Category ex: electronics or gadgets"
    },
    {
        key:"brand",
        displayName:"Brand",
        type:"string",
        viewOnly:false,
    },
    {
        key:"price",
        displayName:"Price",
        type:"number",
        viewOnly:false,
    },
    {
        key:"purchaseDate",
        displayName:"Purchase Date",
        type:"date",
        viewOnly:false,
    },
    {
        kry:"warrantyExpiry",
        displayName:"Warranty Expiry",
        type:"date",
        viewOnly:false
    },
    {
        key:"images",
        displayName:"Images",
        type: "imageArray",
        viewOnly:false
    }
]