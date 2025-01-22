import { BackHeader2 } from '@/app/(home)/components/shared/BackHeader';
import DesignContent from './components/DesignContent';



export default async function OneOffPlan(){
    return (
      <section className="px-4">
          <BackHeader2 title="One - Off PLAN"/>
          <DesignContent/>
      </section>
    )
}