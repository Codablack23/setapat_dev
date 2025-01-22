import DesignCollections from './components/DesignCollections'
import SelectDesignPlan from './components/SelectDesignPlan'
import TopDesigns from './components/TopDesigns'
import Testimonial from './components/Testimonials'
import Sponsors from './components/Sponsor'
import Searchbar from './components/Searchbar'
import Designs from '@/services/Designs'
import { Suspense } from 'react'
import DesignCollectionLoader from './components/loaders/DesignCollectionLoader'
import BottomBar from './BottomBar'


export default async function Home() {
  const res = await Designs.getDesignSamples()
      if(res.status === "success" && res.designSamples){
      const designCollection = res.designSamples.filter((design:any)=>design.category === "design-collection") 
      const topDesign = res.designSamples.filter((design:any)=>design.category === "top-designs")

      return  (
        <section className="text-[#333333] px-4 py-3">
          <Searchbar />
          <SelectDesignPlan/>
          <Suspense fallback={<DesignCollectionLoader title="Design Collection"/>}>
            <DesignCollections collections={designCollection}/>
          </Suspense>
          <div className="my-4 hidden sm:block">
            <hr />
          </div>
          <Suspense fallback={<DesignCollectionLoader title="Top Designs"/>}>
          <TopDesigns
            dataList={topDesign}
            />
          </Suspense>
          <hr />
          <Testimonial/>
          <hr />
          <Sponsors/>
          <br />
          <br />
          <br className="hidden md:block"/>
          <br className="hidden md:block"/>
          <br className="hidden md:block" />

          <BottomBar currentTab="home"/>
        </section>
      )
      }
    return (
      <section className="">
      <Searchbar />
      <SelectDesignPlan/>
      <hr />
      <DesignCollectionLoader title="Design Collection"/>
      <div className="my-4 hidden sm:block">
            <hr />
        </div>
      <DesignCollectionLoader title="Top Designs"/>
      <hr />
      <Testimonial/>
      <hr />
      <Sponsors/>
      <br />
      <br />
      <br />
      <hr />
      <BottomBar currentTab="home"/>
      </section>
    )
}
