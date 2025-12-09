import { paperSizes } from "@/app/constants/designTypeSizes"

export const fileFormats  = [".jpg",".jpeg",".png",".ai",".svg",".pdf"]

export const QUICK_DELIVERY__TIME_SINGLE_PAGE_IN_HRS = 6
export const QUICK_DELIVERY__TIME_PER_PAGE_IN_HRS = 4
export const EDIT_FEE = 1250

export const DESIGN_EXTRAS_OPTIONS = [
  {
    value: "Roll Up Banner",
    label: "Roll Up Banner",
    baseUnit: "ft",
    width: 3,
    height: 7,
    price: 1000,
  },
  {
    value: "Flex Banner",
    label: "Flex Banner",
    baseUnit: "ft",
    width: 3,
    height: 7,
    price: 1000,
  },

  // --- Flyer A5 ---
  (() => {
    const unit = paperSizes.a5.defaultUnit ?? "mm";
    const [width, height] = paperSizes.a5.dimensions[unit];
    return {
      value: "Flyer A5",
      label: (
        <span>
          Flyer <span className="font-normal">A5</span>
        </span>
      ),
      baseUnit: unit,
      width,
      height,
      price: 1000,
    };
  })(),

  // --- Flyer A6 ---
  (() => {
    const unit = paperSizes.a6.defaultUnit ?? "mm";
    const [width, height] = paperSizes.a6.dimensions[unit];
    return {
      value: "Flyer A6",
      label: (
        <span>
          Flyer <span className="font-normal">A6</span>
        </span>
      ),
      baseUnit: unit,
      width,
      height,
      price: 1000,
    };
  })(),

  // --- Poster A4 ---
  (() => {
    const unit = paperSizes.a4.defaultUnit ?? "mm";
    const [width, height] = paperSizes.a4.dimensions[unit];
    return {
      value: "Poster A4",
      label: (
        <span>
          Poster <span className="font-normal">A4</span>
        </span>
      ),
      baseUnit: unit,
      width,
      height,
      price: 1000,
    };
  })(),

  // --- Poster A3 ---
  (() => {
    const unit = paperSizes.a3.defaultUnit ?? "mm";
    const [width, height] = paperSizes.a3.dimensions[unit];
    return {
      value: "Poster A3",
      label: (
        <span>
          Poster <span className="font-normal">A3</span>
        </span>
      ),
      baseUnit: unit,
      width,
      height,
      price: 1000,
    };
  })(),

  // --- Poster A2 ---
  (() => {
    const unit = paperSizes.a2.defaultUnit ?? "mm";
    const [width, height] = paperSizes.a2.dimensions[unit];
    return {
      value: "Poster A2",
      label: (
       <span>
          Poster <span className="font-normal">A2</span>
        </span>
      ),
      baseUnit: unit,
      width,
      height,
      price: 1000,
    };
  })(),

  // --- Poster A1 ---
  (() => {
    const unit = paperSizes.a1.defaultUnit ?? "mm";
    const [width, height] = paperSizes.a1.dimensions[unit];
    return {
      value: "Poster A1",
      label: (
        <span>
          Poster <span className="font-normal">A1</span>
        </span>
      ),
      baseUnit: unit,
      width,
      height,
      price: 1000,
    };
  })(),

  // --- Poster A0 ---
  (() => {
    const unit = paperSizes.a0.defaultUnit ?? "mm";
    const [width, height] = paperSizes.a0.dimensions[unit];
    return {
      value: "Poster A0",
      label: (
        <span>
          Poster <span className="font-normal">A0</span>
        </span>
      ),
      baseUnit: unit,
      width,
      height,
      price: 1000,
    };
  })(),

  {
    value:"Web Banner",
    label: "Web Banner",
    baseUnit: "px",
    width: 3,
    height: 7,
    price: 1000,
  },

  // Tags
  {
    value: "Tags",
    label: "Tags",
    baseUnit: "ft",
    disabled: true,
    width: 3,
    height: 7,
    price: 1000,
  },

  // Custom
  {
    value: "Custom",
    label: "Custom",
    baseUnit: "ft",
    width: 3,
    height: 7,
    price: 1000,
  },
];

export const ORDER_FORMATS:{
    [key:string]:string[]
} = {
    basic:["jpeg","png","pdf"],
    standard:["jpeg","png","pdf","ai"],
    premium:["jpeg","png","pdf","ai","svg"]
}
export type designPackages = "premium" | "basic" | "standard"
