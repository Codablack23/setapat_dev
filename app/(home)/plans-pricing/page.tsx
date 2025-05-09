import React from 'react'
import Link from 'next/link'
import RightExpandIcon from '@/app/icons/rightexpand'
import Header from '../components/shared/Header'
import { plans } from './data';
import ChevronDown from '@/app/icons/chevron-down';

export default function Page() {
  return (
    <section className="px-4">
        <Header title="PLANS & PRICING"/>
        <section className="max-w-[600px] mx-auto min-h-screen">
          {plans.map((plan)=>(
            <div key={plan.title}>
              <Link href={plan.url}>
                <header className="border border-black rounded-[7px] justify-between px-[14px] h-9 bg-[#F0F0F0] sm:h-[51px] flex items-center">
                  <p className="sm:font-bold text-xs sm:text-lg">{plan.title} Plan</p>
                  <button className="sm:h-9 sm:w-9 h-6 w-6 flex items-center justify-center">
                    <ChevronDown className="-rotate-90 lg:hidden" height={12} width={12}/>
                    <ChevronDown className="-rotate-90 hidden lg:inline"/>
                  </button>
                </header>
                <div className="mt-[4px] sm:mt-1 mb-[42px] sm:mb-8">
                  <p className="text-xs sm:text-lg">{plan.content}</p>
                </div>
              </Link>
            </div>
          ))}
        </section>
        <hr />
    </section>
  )
}
