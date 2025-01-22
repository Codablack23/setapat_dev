import React from 'react'
import Header from '../cart/components/header'
import LinedTitle from '../profile/components/LinedTitle'

export default function Page() {
  return (
    <section>
        <header className="px-4">
            <Header title="ABOUT SETAPAT"/>
        </header>
        <div className="px-4">
                <LinedTitle title="History"/>
                <div className="mb-8">
                    <p className="font-normal md:text-lg text-sm">
                    Setapat (Apartment Setup). So originally setapat is from the concept of &quot;apartment setup&quot; apartment which refers to your workspace, your canvas, your confined, whitespace, the perimeter in which design has to be done. So we leverage on the principles of design to set up the elements required for a particular design in that space. This is the simple history of setapat
                    </p>
                    <p className='md:text-lg text-sm'>
                    Apartment + Setup = Setapat
                    </p>
                    <p className="my-2 md:text-lg text-sm">
                    Setapat is a creative design company that provides a wide range of designs, strategy, setup and more.
                    Setapat specializes in offering digital design services to freelancers, startups, SMEs, Enterprise, NGOs and education.
                    It carries out production, prints, installations construction, documentation, storage, maintenance of its designs, offers technical support and training as its extended services to simplify its design processes.
                    </p>
                </div>

                <LinedTitle title="Purpose"/>
                <div className="mb-8">
                    <p className="font-normal md:text-lg text-sm">
                    Our Why; Quality, affordability, accessibility, and reliability.
                    </p>
                </div>


                <LinedTitle title="Vision"/>
                <div className="mb-8">
                    <p className="font-normal md:text-lg text-sm">
                    To help people and businesses throughout the world design better, faster, and accomplish more.
                    </p>
                </div>

                <LinedTitle title="Mission"/>
                <div className="mb-8">
                    <p className="font-normal md:text-lg text-sm">
                    We strive to offer our customers the best available packages, the lowest possible prices at the quickest possible time.
                    </p>
                </div>

                <LinedTitle title="Core Values"/>
                <div className="mb-8">
                    <p className="font-normal md:text-lg text-sm">
                    Quality, Originality, Innovation, Patriotism, Trust, Respect.
                    </p>
                </div>


        </div>
    </section>
  )
}
