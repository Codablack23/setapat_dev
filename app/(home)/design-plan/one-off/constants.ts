import { DesignType } from "@/lib/interfaces";
import {
    paperSizes,
    facebookSizes,
    instagramSizes,
    twitterSizes,
    linkedInSizes,
    pinterestSizes,
    youtubeSizes
} from "@/app/constants/designTypeSizes";

export const designTypes:DesignType[] = [
    {
        name: "Flyer",
        class:"A",
        slug: "flyer",
        units:["mm","cm","in","px"],
        id:"1",
        subtypes: [],
        sizes:[ paperSizes.a5, paperSizes.a6,]
    },
    {
        name: "Poster",
        slug: "poster",
        class:"A",
        units:["mm","cm","in","px"],
        id:"2",
        subtypes: [],
        sizes:[
            paperSizes.a0,
            paperSizes.a1,
            paperSizes.a2,
            paperSizes.a3,
            paperSizes.a4,
        ]
    },
    {
        class:"A",
        name: "Invitation Card",
        slug: "invitation-card",
        units:["mm","cm","in","px"],
        id:"3",
        subtypes: [],
        sizes:[ paperSizes.a5, paperSizes.a6,]
    },
    {
        class:"A",
        name: "Facebook",
        slug: "faceboook",
        units:["px"],
        id:"4",
        subtypes: [],
        sizes:facebookSizes
    },
    {
        name: "Instagram",
        class:"A",
        slug:"instagram",
        units:["px"],
        id:"5",
        subtypes: [],
        sizes:instagramSizes,
    },
    {
        name: "Twitter",
        class:"A",
        slug:"twitter",
        units:["px"],
        id:"6",
        subtypes: [],
        sizes:twitterSizes
    },
    {
        name: "LinkedIn",
        class:"A",
        slug: "linkedin",
        id:"7",
        units:["px"],
        subtypes: [],
        sizes:linkedInSizes
    },
    {
        name: "Pinterest",
        slug: "pinterest",
        class:"A",
        id:"8",
        units:["px"],
        subtypes: [],
        sizes:pinterestSizes
    },
    {
        name: "YouTube",
        slug: "YouTube",
        class:"A",
        id:"9",
        units:["px"],
        subtypes: [],
        sizes:youtubeSizes,
    },
    {
        name: "Certificate",
        slug: "certificate",
        class:"A",
        units:["mm","cm","in","px"],
        id:"10",
        subtypes: [],
        sizes:[ paperSizes.a3, paperSizes.a4,]
    },
    {
        name: "Business Card",
        slug: "business-card",
        class:"A",
        units:["mm","cm","in","px"],
        id:"11",
        subtypes: [],
        sizes:[
            {
                label:"",
                slug:"",
                dimensions:{
                    in:[3.5,2]
                },
            }
        ]
    },
    {
        class:"A",
        name: "Letterhead",
        slug: "letterhead",
        units:["mm","cm","in","px"],
        id:"12",
        subtypes: [],
        sizes:[paperSizes.a4]
    },
    {
        class:"A",
        name: "Book Cover",
        slug: "book-cover",
        units:["mm","cm","in","px"],
        id:"13",
        subtypes: [],
        sizes:[paperSizes.a4,paperSizes.a5]
    },
    {
        class:"A",
        name: "Cover Art",
        slug: "cover-art",
        units:["mm","cm","in","px"],
        id:"14",
        subtypes: [],
        sizes:[
            {
                label:"A5",
                slug:"a5",
                dimensions:{
                    mm:[148,210],
                    cm:[14.8,21.0],
                }
            }
        ]
    },
    {
        class:"A",
        name: "Envelope",
        slug: "envelope",
        id:"15",
        units:["mm","cm","in","px"],
        subtypes: [],
        sizes:[paperSizes.a4_doc]
    },{
        class:"A",
        name: "Product Label",
        slug: "product-label",
        units:["mm","cm","in","px","ft"],
        id:"16",
        subtypes: [],
        sizes:[]
    },
    {
        class:"A",
        name: "Product Pack",
        slug: "product-pack",
        id:"17",
        units:["mm","cm","in","px"],
        subtypes: [],
        sizes:[]
    },
    {
        class:"A",
        name: "Flex Banner",
        slug: "flex-banner",
        id:"18",
        units:["mm","cm","in","px","ft"],
        subtypes: [],
        sizes:[]
    },
    {
        class:"A",
        name: "Web Banner",
        slug: "web-banner",
        id:"19",
        units:["mm","cm","in","px","ft"],
        subtypes: [],
        sizes:[]
    },
    {
        class:"A",
        name: "brochure",
        slug: "brochure",
        id:"20",
        units:["mm","cm","in","px"],
        subtypes: [],
        sizes:[paperSizes.a4,paperSizes.a5]
    },
    {
        class:"A",
        name: "Programme",
        slug: "programme",
        units:["mm","cm","in","px"],
        id:"21",
        subtypes: [],
        sizes:[paperSizes.a3,paperSizes.a4,paperSizes.a5]
    },
    {
        class:"A",
        name: "Jotter",
        slug: "jotter",
        id:"22",
        units:["mm","cm","in","px"],
        subtypes: [],
        sizes:[paperSizes.a3,paperSizes.a4,paperSizes.a5,paperSizes.a6]
    },
    {
        class:"A",
        name: "Newsletter",
        slug: "newsletter",
        units:["mm","cm","in","px"],
        id:"23",
        subtypes: [],
        sizes:[paperSizes.a3,paperSizes.a4]
    },
    {
        class:"A",
        name: "Proposal",
        slug: "proposal",
        units:["mm","cm","in","px"],
        id:"24",
        subtypes: [],
        sizes:[paperSizes.a3,paperSizes.a4]
    },
    {
        class:"A",
        name: "Invoice",
        slug: "invoice",
        id:"25",
        units:["mm","cm","in","px"],
        subtypes: [],
        sizes:[paperSizes.a4,paperSizes.a5,paperSizes.a6]
    },
]