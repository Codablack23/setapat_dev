import React from 'react'
import Header from '@/app/(home)/cart/components/header'
import RateCard from '../components/RateCard'
import { BackHeader2 } from '../../components/shared/BackHeader'

function Hr(){
    return (
        <div className="h-[1px] w-full bg-[#D2D2D2] mt-[14px] mb-[7px] sm:mb-[31px]"></div>
    )
}

export default function Page() {
  return (
    <section className="px-4">
        <BackHeader2 title="PLANS & PRICING"/>
        <div className="h-[1px] w-full bg-[#D2D2D2] mt-[14px] my-[7px] sm:hidden"></div>
        <div className="max-w-[909px] min-h-screen mx-auto">
            <div className="">
                <p className="mt-2 sm:mb-4 md:text-base text-sm">Flyer, Poster, Invitation Card, <span className="font-black">Social Media</span>: Facebook, Instagram, Twitter, YouTube, Pinterest, LinkedIn, Business Card, Letterhead, Envelop, Flex Banner, Web Banner, Brochure,  Programme, Jotter,  Newsletter, Proposal, Invoice.</p>
                <RateCard
                basic={"₦5,000"}
                standard={"₦10,000"}
                premium={"₦20,000"}
                />
                <Hr/>
            </div>
            <div>
                <p className="mt-2 sm:mt-4 md:text-base text-sm">Certificate</p>
                <RateCard
                basic={"₦7,500"}
                standard={"₦15,000"}
                premium={"₦30,000"}
                />
                <Hr/>
            </div>
            <div>
                <p className="mt-2 sm:mt-4 md:text-base text-sm">Book Cover, Cover Art, Product Label.</p>
                <RateCard
                basic={"₦10,000"}
                standard={"₦20,000"}
                premium={"₦40,000"}
                />
                <Hr/>
            </div>
            <div>
                <p className="mt-2 sm:mt-4 md:text-base text-sm">Product Pack</p>
                <RateCard
                basic={"₦20,000"}
                standard={"₦40,000"}
                premium={"₦80,000"}
                />
                <div className="h-[1px] w-full bg-[#D2D2D2] mt-[14px] hidden sm:block"></div>

            </div>
        </div>

    </section>
  )
}
