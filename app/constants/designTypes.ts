import { DesignType, UnitsType } from "@/lib/interfaces";
import {
    paperSizes,
    facebookSizes,
    instagramSizes,
    twitterSizes,
    linkedInSizes,
    pinterestSizes,
    youtubeSizes
} from "./designTypeSizes";

import { generateFullUnit } from "@/utils/helpers";

interface Conversions{
    [key:string]:number;
}

const unitConversions:Conversions = {
    mm:1,
    cm:10,
    inch:0.03937,
    in:0.03937,
    px:3.7795,
    ft:0.003281,
}

export const getConversionByDefaultUnit = (unit:string,baseUnit:string) => {
    return (unitConversions[baseUnit]/unitConversions[unit]);
}

export const designTypes:DesignType[] = [
    {
        name: "Flyer",
        class:"A",
        slug: "flyer",
        units:["mm","cm","in","px"],
        defaultUnit: "mm",
        id:"1",
        subtypes: [],
        sizes:[ paperSizes.a5, paperSizes.a6,]
    },
    {
        name: "Poster",
        slug: "poster",
        class:"A",
        defaultUnit: "mm",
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
        defaultUnit: "mm",
        id:"3",
        subtypes: [],
        sizes:[ paperSizes.a5, paperSizes.a6]
    },
    {
        class:"A",
        name: "Facebook",
        slug: "faceboook",
        defaultUnit: "px",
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
        defaultUnit: "px",
        id:"5",
        subtypes: [],
        sizes:instagramSizes,
    },
    {
        name: "Twitter",
        class:"A",
        slug:"twitter",
        units:["px"],
        defaultUnit:"px",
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
        defaultUnit: "px",
        subtypes: [],
        sizes:linkedInSizes
    },
    {
        name: "Pinterest",
        slug: "pinterest",
        class:"A",
        id:"8",
        units:["px"],
        defaultUnit: "px",
        subtypes: [],
        sizes:pinterestSizes
    },
    {
        name: "YouTube",
        slug: "YouTube",
        class:"A",
        id:"9",
        units:["px"],
        defaultUnit: "px",
        subtypes: [],
        sizes:youtubeSizes,
    },
    {
        name: "Certificate",
        slug: "certificate",
        class:"A",
        units:["mm","cm","in","px"],
        defaultUnit: "mm",
        id:"10",
        subtypes: [],
        sizes:[ paperSizes.a3, paperSizes.a4,]
    },
    {
        name: "Business Card",
        slug: "business-card",
        class:"A",
        units:["mm","cm","in","px"],
        defaultUnit:"in",
        id:"11",
        subtypes: [],
        sizes:[
            {
                label:"Business Card",
                slug:"business-card",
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
        defaultUnit: "mm",
        id:"12",
        subtypes: [],
        sizes:[paperSizes.a4]
    },
    {
        class:"A",
        name: "Book Cover",
        slug: "book-cover",
        units:["mm","cm","in","px"],
        defaultUnit: "mm",
        id:"13",
        subtypes: [],
        sizes:[paperSizes.a4,paperSizes.a5]
    },
    {
        class:"A",
        name: "Cover Art",
        slug: "cover-art",
        units:["mm","cm","in","px"],
        defaultUnit: "mm",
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
        defaultUnit: "mm",
        id:"15",
        units:["mm","cm","in","px"],
        subtypes: [],
        sizes:[paperSizes.a4_doc]
    },{
        class:"A",
        name: "Product Label",
        slug: "product-label",
        units:["mm","cm","in","px","ft"],
        defaultUnit: "mm",
        id:"16",
        subtypes: [],
        sizes:[
            {
                label:"Custom",
                slug:"custom",
                dimensions:{
                    mm:[148,210],
                    cm:[14.8,21.0],
                }
            }
        ]
    },
    {
        class:"A",
        name: "Product Pack",
        slug: "product-pack",
        id:"17",
        units:["mm","cm","in","px"],
        defaultUnit: "mm",
        subtypes: [],
        sizes:[
            {
                label:"Custom",
                slug:"custom",
                dimensions:{
                    mm:[148,210],
                    cm:[14.8,21.0],
                }
            }
        ]
    },
    {
        class:"A",
        name: "Flex Banner",
        slug: "flex-banner",
        id:"18",
        units:["mm","cm","in","px","ft"],
        defaultUnit: "mm",
        subtypes: [],
        sizes:[
            {
                label:"Custom",
                slug:"custom",
                dimensions:{
                    mm:[148,210],
                    cm:[14.8,21.0],
                }
            }
        ]
    },
    {
        class:"A",
        name: "Web Banner",
        slug: "web-banner",
        id:"19",
        units:["mm","cm","in","px","ft"],
        defaultUnit: "mm",
        subtypes: [],
        sizes:[
            {
                label:"Custom",
                slug:"custom",
                dimensions:{
                    mm:[148,210],
                    cm:[14.8,21.0],
                }
            }
        ]
    },
    {
        class:"A1",
        name: "Brochure",
        slug: "brochure",
        id:"20",
        units:["mm","cm","in","px"],
        defaultUnit: "mm",
        subtypes: [],
        sizes:[paperSizes.a4,paperSizes.a5]
    },
    {
        class:"A1",
        name: "Programme",
        slug: "programme",
        units:["mm","cm","in","px"],
        defaultUnit: "mm",
        id:"21",
        subtypes: [],
        sizes:[paperSizes.a3,paperSizes.a4,paperSizes.a5]
    },
    {
        class:"A1",
        name: "Jotter",
        slug: "jotter",
        id:"22",
        units:["mm","cm","in","px"],
        defaultUnit: "mm",
        subtypes: [],
        sizes:[paperSizes.a3,paperSizes.a4,paperSizes.a5,paperSizes.a6]
    },
    {
        class:"A1",
        name: "Newsletter",
        slug: "newsletter",
        units:["mm","cm","in","px"],
        defaultUnit: "mm",
        id:"23",
        subtypes: [],
        sizes:[paperSizes.a3,paperSizes.a4]
    },
    {
        class:"A",
        name: "Proposal",
        slug: "proposal",
        units:["mm","cm","in","px"],
        defaultUnit: "mm",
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
        defaultUnit: "mm",
        subtypes: [],
        sizes:[paperSizes.a4,paperSizes.a5,paperSizes.a6]
    },
]

export const getDefaultDesignType =()=>{
    const defaultDesign = designTypes[0]
    const _name = defaultDesign.name
    const _class = defaultDesign.class

    // get units from the default design type and generate options for the page setup modal
    const _units = defaultDesign.units
    const _unit = defaultDesign.units[0]
    const defaultPaperType = defaultDesign.sizes[0]
    const supportedDimensionUnits = Object.keys(defaultPaperType.dimensions)
    const _unitsOptions = _units.map(unit => {
        const value = unit
        const label = generateFullUnit(value)
        const disabled = !supportedDimensionUnits.includes(value)

        return {value,label,disabled}
    })
    const _paperType = defaultPaperType.slug
    const _paperSizes = defaultDesign.sizes
    const _paperSizesOptions = _paperSizes.map(size=>{
        const value = size.slug
        const label = size.label

        return {value,label}
    })

    //get dimensions, width and height from the default design type
    const dimensionByUnit = defaultPaperType.dimensions[defaultDesign.defaultUnit??_units[0]]
    const defaultDimension = defaultPaperType.dimensions[supportedDimensionUnits[0]]
    const _dimensions = dimensionByUnit ?? defaultDimension
    const [_width,_height] = _dimensions

    return {
        _name,
        _unit,
        _class,
        _units,
        _width,
        _height,
        _paperType,
        _dimensions,
        _paperSizes,
        _unitsOptions,
        _paperSizesOptions,
    }
}
export const getDesignTypeDetails =(designType:DesignType)=>{
    const _name = designType.name
    const _class = designType.class
    const supportedDimensionUnits = Object.keys(designType.sizes[0].dimensions)

    // get units from the default design type and generate options for the page setup modal
    const _units = designType.units
    const _unit = designType.defaultUnit ?? (supportedDimensionUnits[0] as UnitsType) ?? designType.units[0]
    
    const _unitsOptions = _units.map(unit => {
        const value = unit
        const label = generateFullUnit(value)
        const disabled = !supportedDimensionUnits.includes(value)

        return {value,label,disabled}
    })

    const defaultPaperType = designType.sizes[0]
    const _paperType = defaultPaperType.slug
    const _paperSizes = designType.sizes

    const _paperSizesOptions = _paperSizes.map(size=>{
        const value = size.slug
        const label = size.label

        return {value,label}
    })

    //get dimensions, width and height from the default design type
    
    const dimensionByUnit = defaultPaperType.dimensions[designType.defaultUnit??_units[0]]
    const defaultDimension = defaultPaperType.dimensions[supportedDimensionUnits[0]]
    const _dimensions = dimensionByUnit ?? defaultDimension
    const [_width,_height] = _dimensions

    return {
        _name,
        _unit,
        _class,
        _units,
        _width,
        _height,
        _paperType,
        _dimensions,
        _paperSizes,
        _unitsOptions,
        _paperSizesOptions,
    }
}
export const getDesignTypeDetailsByName =(design:string | null)=>{
    const designType = designTypes.find(type => type.name.toLowerCase() === design?.toLowerCase())
    if(!designType) return null
    const defaultDesign = designType
    const _name = defaultDesign.name
    const _class = defaultDesign.class

    // get units from the default design type and generate options for the page setup modal
    const _units = defaultDesign.units
    const _unit = defaultDesign.defaultUnit ?? defaultDesign.units[0]
    const defaultPaperType = defaultDesign.sizes[0]
    const supportedDimensionUnits = Object.keys(defaultPaperType.dimensions)

    const _unitsOptions = _units.map(unit => {
        const value = unit
        const label = generateFullUnit(value)
        const disabled = !supportedDimensionUnits.includes(value)

        return {value,label,disabled}
    })

    const _paperType = defaultPaperType.slug
    const _paperSizes = defaultDesign.sizes
    const _paperSizesOptions = _paperSizes.map(size=>{
        const value = size.slug
        const label = size.label

        return {value,label}
    })

    


    //get dimensions, width and height from the default design type
    const dimensionByUnit = defaultPaperType.dimensions[defaultDesign.defaultUnit??_units[0]]
    const defaultDimension = defaultPaperType.dimensions[supportedDimensionUnits[0]]
    const _dimensions = dimensionByUnit ?? defaultDimension

    const [_width,_height] = _dimensions

    return {
        _name,
        _unit,
        _class,
        _units,
        _width,
        _height,
        _paperType,
        _dimensions,
        _paperSizes,
        _unitsOptions,
        _paperSizesOptions,
    }
}