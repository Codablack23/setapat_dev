import { UnitsType } from "@/lib/interfaces";

type UnitsConversion = {
    [key in UnitsType]:number
}

export const unitsconversion:UnitsConversion = {
    mm:1,
    cm:0.1,
    in:0.039,
    inch:0.039,
    px:3.78,
    ft:0.0033
}