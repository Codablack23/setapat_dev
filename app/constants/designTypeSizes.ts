import {Dimensions, Size} from "@/lib/interfaces"

interface DesignSize{
    [key: string]: Size
}
export const paperSizes:DesignSize = {
    a0: {
        label:"A0",
        slug:"a0",
        dimensions:{
            mm:[841, 1189],
            cm:[84.1, 118.9],
        }
    },
    a1: {
        label:"A1",
        slug:"a1",
        dimensions:{
            mm:[594,841],
            cm:[59.4,84.1],
        }
    },
    a2: {
        label:"A2",
        slug:"a2",
        dimensions:{
            mm:[420,594],
            cm:[42.0,59.4],
        }
    },
    a3: {
        label:"A3",
        slug:"a3",
        dimensions:{
            mm:[297 ,420],
            cm:[29.7,42.0],
        }
    },
    a4: {
        label:"A4",
        slug:"a4",
        dimensions:{
            mm:[210,297],
            cm:[21.0,29.7],
        }
    },
    a5: {
        label:"A5",
        slug:"a5",
        dimensions:{
            mm:[148,210],
            cm:[14.8,21.0],
        }
    },
    a6: {
        label:"A6",
        slug:"a6",
        dimensions:{
            mm:[105 ,148,],
            cm:[10.5,14.8],
        }
    },
    square:{
        label:"Square",
        slug:"square",
        dimensions:{
            mm:[210 ,210],
            cm:[21.0,21.0],
        }
    },
    a4_doc:{
        label:"A4 Doc",
        slug:"a4-doc",
        dimensions:{
            mm:[220 ,110],
            cm:[22.0,11.0],
        }
    }
}

export const facebookSizes = [
    {
        label:"Facebook Post",
        slug:"facebook-post",
        dimensions:{
            px:[940,788]
        }
    },
    {
        label:"Facebook Cover",
        slug:"facebook-cover",
        dimensions:{
            px:[1640,924]
        }
    },
    {
        label:"Facebook Ad",
        slug:"facebook-ad",
        dimensions:{
            px:[1200,628]
        }
    },
    {
        label:"Facebook Event Cover",
        slug:"facebook-event-cover",
        dimensions:{
            px:[1920,1080]
        }
    },
    {
        label:"Facebook Shop Ad",
        slug:"facebook-shop-ad",
        dimensions:{
            px:[1200,628]
        }
    },
    {
        label:"Facebook Cover Shop Ad",
        slug:"facebook-cover-shop-ad",
        dimensions:{
            px:[1024,1024]
        }
    }
]
export const instagramSizes = [
    {
        label:"Instagram Post",
        slug:"instagram-post",
        dimensions:{
            px:[1080,1080]
        }
    },
    {
        label:"Instagram Story",
        slug:"instagram-story",
        dimensions:{
            px:[1080 ,1920]
        }
    },
    {
        label:"Instagram Ad",
        slug:"instagram-ad",
        dimensions:{
            px:[1080 , 1080]
        }
    },
    {
        label:"Instagram Reel",
        slug:"instagram-reel",
        dimensions:{
            px:[1080 ,1080]
        }
    },
    {
        label:"Instagram Ad Story",
        slug:"instagram-ad-story",
        dimensions:{
            px:[1080 ,1080 ]
        }
    },
]

export const twitterSizes = [
    {
        label:"Twitter Post",
        slug:"twitter-post",
        dimensions:{
            px:[1600,900]
        }
    }
]
export const linkedInSizes = [
    {
        label:"LinkedIn Banner",
        slug:"linkedin-banner",
        dimensions:{
            px:[1584,396]
        }
    }
]
export const pinterestSizes = [
    {
        label:"Pinterest PM",
        slug:"pinterest-pm",
        dimensions:{
            px:[1000,1500]
        }
    }
]
export const youtubeSizes = [
    {
        label:"YouTube Channel Art",
        slug:"youtube-channel-art",
        dimensions:{
            px:[2560,1440]
        }
    }
]
export const getDimension = (orientation:"portrait"| "landscape",size:Size)=>{

    const dimension = size.dimensions
    const newDimension:Dimensions = {}
    const units = Object.keys(dimension)

    console.log({orientation})

    units.forEach(unit=>{
        const [x,y] = dimension[unit]
        newDimension[unit] = [
            (orientation === "landscape" && x > y) ? x : y,
            (orientation === "landscape" && y < x) ? y : x,
        ]
    })

    return {
        ...size,
        dimensions:newDimension
    } as Size
}