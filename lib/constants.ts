export const fileFormats  = [".jpg",".jpeg",".png",".ai",".svg",".pdf"]

export const QUICK_DELIVERY__TIME_SINGLE_PAGE_IN_HRS = 6
export const QUICK_DELIVERY__TIME_PER_PAGE_IN_HRS = 4
export const EDIT_FEE = 1250

export const DESIGN_EXTRAS_OPTIONS = [
    {
        value:"Roll Up Banner",
        label:"Roll Up Banner",
        baseUnit:"ft",
        width:3,
        height:7,
        price:1000
    },
    {
        value:"Flex Banner",
        label:"Flex Banner",
        baseUnit:"ft",
        width:3,
        height:7,
        price:1000
    },
    {
        value:"Tags",
        label:"Tags",
        baseUnit:"ft",
        disabled:true,
        width:3,
        height:7,
        price:1000
    },
    {
        value:"Custom",
        label:"Custom",
        width:3,
        height:7,
        baseUnit:"ft",
        price:1000
    },
]

export const ORDER_FORMATS:{
    [key:string]:string[]
} = {
    basic:["jpeg","png","pdf"],
    standard:["jpeg","png","pdf","ai"],
    premium:["jpeg","png","pdf","ai","svg"]
}
export type designPackages = "premium" | "basic" | "standard"
