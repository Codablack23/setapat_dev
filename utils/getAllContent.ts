import { getContents } from "@/services/Contentful"

interface Data{
    [key:string]:any
  }
  interface Package{
    design_samples:Data[],
    plan:string,
    [key:string]:any
  }
  interface AllContent{
    designPackages:{
      basic:Package
      standard:Package
      premium:Package
    },
    sizing:Data,
    designTypes:Data[]
  }
  
  export const getAllContents = async ()=>{
    const res = await getContents()
  
    let content:AllContent | null = null
    
    if(res.status === "success"){
        const items = res.content.items
        const [designSamples,designDetails] = items
  
       const sizingObject:Data = {}
       designDetails.fields.sizing.forEach((element:Data) => {
         sizingObject[element.title]=element
       });
        const newContent:AllContent = {
          designPackages:{
            basic:{
              design_samples:designSamples.fields.basic_designs,
              ...designDetails.fields.packages[0]
            }, 
            standard:{
              design_samples:designSamples.fields.standard_designs,
              ...designDetails.fields.packages[1]
            },
            premium:{
              design_samples:designSamples.fields.premium_designs,
              ...designDetails.fields.packages[2]
            },
          },
          sizing:sizingObject,
          designTypes:designDetails.fields.designTypes,
        }
        content = newContent
    }
    return content;
}