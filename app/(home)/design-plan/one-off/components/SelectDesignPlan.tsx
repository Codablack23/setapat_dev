'use client';

import {useContext, useState} from 'react'
import { OneOffOrderContext } from '@/app/contexts/one-off-order/OneOffOrderContext';
import { DesignPlanData, designPlans, designPlansData } from '@/app/constants';
import SetapatCheckBox from '@/app/(home)/components/SetapatCheckbox';
import ConfirmationModal from './PackageModal';
import ContinueButton from './ContinueButton';
import { ListItemProps, PackageItemProps, QuickDelivery } from '@/lib/interfaces';

function QuickDeliveryCard(props:QuickDelivery){
  const {quickDelivery,handleSetQuickDelivery,quickDeliveryPrice} = props
  return (
    <li className="flex px-4 mt-[7px] bg-[#E3E3E3] h-6 sm:h-11 justify-between items-center">
    <div className="flex gap-[12px] accent-gray-300 items-center">
      <SetapatCheckBox checked={quickDelivery} onClick={handleSetQuickDelivery}/>
      <p className="ml-1 text-xs sm:text-base font-normal sm:font-medium">Quick Delivery (6hrs or Less)</p>
    </div>
    <p className="text-xs sm:text-base font-bold">₦{quickDeliveryPrice.toLocaleString(undefined)}</p>
 </li>
  )
}

function ListItem(props:ListItemProps){
  const {title,value} = props
  return(
    <li className="flex px-4 border border-gray-100 justify-between h-6 sm:h-11 items-center">
      <p className="font-light text-xs sm:text-base">{title}</p>
      <p className="font-semibold text-xs sm:text-base capitalize">{value}</p>
   </li>
  )
}

function PackageItem(props:PackageItemProps){
  const {newOrder,pageSetup} = useContext(OneOffOrderContext)
  const [open,setOpen] = useState(false)
  const {handleSelect,plan,price} = props

  const handleClick=()=>{
    if(pageSetup.length > 1){
      setOpen(true)
      return;
    }
    handleSelect()
  }
  function handleContinue(){
    handleSelect()
    setOpen(false)
  }
  return (
    <>
        {open && (
          <ConfirmationModal
          onCancel={()=>setOpen(false)}
          onContinue={handleContinue}
          title={<p className="font-bold">Change of Package</p>}
          description={<p >All corresponding cost <br /> will be applied</p>}
        />
        )}
       <li
        onClick={handleClick}
        className={`text-center cursor-pointer text-xl border-b-[5px] transition-all ${newOrder.designPackage.toLowerCase() == plan.value.toLowerCase()?"border-primary text-black":"border-[#A8A8A8] text-[#A8A8A8]"} py-1 bg-gray-300`} key={`design_packages-${plan.value}-1`}>
          <p className="text-lg leading-6 sm:text-xl font-black">₦{price}</p>
          <p className="text-xs leading-3 sm:text-sm font-normal uppercase">{plan.label}</p>
      </li>
    </>
  )
}

function Header(){
  const {handleSelectPackage,newOrder} = useContext(OneOffOrderContext)

  const getPlanItem = (plan:DesignPlanData) => {
    const currentPlan = designPlans[plan.value]
    const price = currentPlan.price[newOrder.class].toLocaleString(undefined)
    return (
        <PackageItem
          price={price}
          plan={plan}
          handleSelect={handleSelectPackage(plan.value)}
        />
    )
  }

  return (
    <ul className="grid grid-cols-3 gap-[1px] sm:gap-3">
          {designPlansData.map(getPlanItem)}
    </ul>
  )
}


export default function SelectDesignPlan(){
    const {
      newOrder,
      handleSetQuickDelivery,
      packageDetails,
    } = useContext(OneOffOrderContext)


    const currentPackage = newOrder.designPackage
    const quickDeliveryPrice = designPlans[currentPackage].price[newOrder.class] * 0.25

    return (
        <div>
            <Header/>
            <ul className="mt-1 sm:mt-4 mb-2 sm:mb-4 text-sm sm:text-base text-[#333333]">
              <ListItem title="Revisions" value={packageDetails.revisions}/>
              <ListItem title="Print-Ready" value={packageDetails.printReady}/>
              <ListItem title="Format" value={packageDetails.format.join(", ")}/>
              <ListItem title="Quality" value={packageDetails.quality}/>
              <ListItem title="Export Resolution" value={packageDetails.exportResolution}/>
              <ListItem title="Delivery Time" value={<p>{ designPlans[currentPackage].deliveryTime}hrs <span className="lowercase">or</span> less </p>} />
              <QuickDeliveryCard
                quickDelivery={newOrder.quickDelivery}
                quickDeliveryPrice={quickDeliveryPrice}
                handleSetQuickDelivery={handleSetQuickDelivery}
              />
            </ul>
            <ContinueButton/>
        </div>
    )
}