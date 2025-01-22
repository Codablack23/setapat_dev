import React from 'react'

interface HeaderProps{
    imageCategory:string,
    selectPlan:(plan:string)=>void
  }

const category = [
    {id:1, type: "image upload"},
    {id:2, type: "preference upload"},
    {id:3, type: "design sample upload"},
  ]


export default function ImgTab (props:HeaderProps) {
    const {selectPlan,imageCategory} = props
    
    console.log(selectPlan);
    return (
       
        <ul className="flex items-center text-center justify-center gap-3 mt-96 mb-4">
            {category.map(tab=>(
          <li 
          onClick={()=>selectPlan(tab.type)}
          className={`flex-1 w-56 text-center cursor-pointer border-b-8 transition-all ${imageCategory == tab.type.toLowerCase()?"border-yellow-400":"border-gray-500 opacity-50"} py-1 bg-gray-300`} key={tab.id}>
            <p className="text-lg font-medium uppercase">{tab.type}</p>
            
                      
          </li>
         ))}
      </ul>

  )
}
