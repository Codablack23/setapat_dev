export interface Data{
    [key:string]:any
  }
export interface Package{
    design_samples:Data[],
    plan:string,
    [key:string]:any
  }
export interface AllContent{
    designPackages:{
      basic:Package
      standard:Package
      premium:Package
    },
    sizing:Data,
    designTypes:Data[]
  }

  interface DropDownDesignType extends Data{
    value:any,
    [key:string]:any
  }
export interface Props{
    content:AllContent,
    currentDesignType:DropDownDesignType,
    currentSize:Data,
    selectSize:(size:Data)=>void
    selectDesignType:(sizing:Data)=>void
}
export type Orientation = "portrait" | "landscape"
export interface DSprops{
    plan:string,
    designSample:Data[]
}
export interface DesignProp{
  design:Data
}

export interface ListObject{
    [key:string]:any
}
export interface DropDownProps{
    title:string,
    active?:ListObject,
    items:Array<ListObject>,
    selectItem:(item:ListObject)=>any
}

export interface DesignSetupProps{
    currentDesignType:Data
    currentSize:Data
}

export interface DesignPlanProps{
    plans:Package[],
    currentPlan:Package,
    currentDesignType:Data,
    pageSetup:Data,
    selectPlan:(plan:Package)=>()=>void
}

export interface PageSetupProps{
    currentSize:Data
    currentDesignType:Data,
    content:AllContent,
    selectSize:(size:Data,pages?:string,orientation?:Orientation)=>void
}