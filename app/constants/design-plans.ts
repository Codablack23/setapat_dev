import { DesignQuality } from "@/lib/interfaces";
interface DesignPlan{
    price: {
        [key:string]:number,
    };
    revison: number;
    printReady: string;
    format: string[];
    quality: DesignQuality;
    exportResolution: string;
    deliveryTime: number;
    extraPageDesignTime: number;
}

export interface DesignPlans{
    basic: DesignPlan,
    standard: DesignPlan,
    premium: DesignPlan
}

export type DesignPlanKeys = "basic" | "standard" | "premium"

export const designPlans:DesignPlans =  {
    basic:{
        price:{ A:5000,B:7500,C:10000,D:20000,A1:3500},
        revison:1,
        printReady:"Yes (PDF)",
        format:["JPEG", "PNG"],
        quality:"Good",
        exportResolution:"300MB",
        deliveryTime:24,
        extraPageDesignTime:3,
    },
    standard:{
        price:{ A:10000,B:15000,C:20000,D:40000,A1:7000},
        revison:2,
        printReady:"Yes (PDF)",
        format:["JPEG", "PNG","AI"],
        quality:"Better",
        exportResolution:"500MB",
        deliveryTime:21,
        extraPageDesignTime:3,
    },
    premium:{
        price:{ A:20000,B:30000,C:40000,D:80000,A1:14000},
        revison:3,
        printReady:"Yes (PDF)",
        format:["JPEG", "PNG","AI","SVG"],
        quality:"Best",
        exportResolution:"700MB",
        deliveryTime:18,
        extraPageDesignTime:3,
    }
}