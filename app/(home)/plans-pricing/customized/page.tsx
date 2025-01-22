import React from 'react'
import { BackHeader2 } from '../../components/shared/BackHeader'
import QuestionMarkIcon from '@/app/icons/question-mark'
import RateCard from '../components/RateCard'



export default function Page() {
  return (
    <section className="px-4">
        <BackHeader2 title="PLANS & PRICING"/>
        <div className="max-w-[909px] mx-auto min-h-screen">
            <div className="border-b sm:hidden border-b-[#D2D2D2] mb-2"></div>
            <p className="text-sm leading-5 sm:text-lg">Customized Plan allows users to submit a specific design order  and then get a quotation for the design.</p>
            <RateCard/>
        </div>
    </section>
  )
}
