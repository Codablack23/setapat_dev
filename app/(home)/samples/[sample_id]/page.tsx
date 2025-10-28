/** @format */
import Designs, { DesignSampleData } from "@/services/Designs";
import { BackHeader2 } from "../../components/shared/BackHeader";
import SamplePageContainer from "./components/SamplePageContainer";
import { Suspense } from "react";
import { SampleLoader } from "./components/SampleLoader";
import BottomBar from "../../BottomBar";

interface PageTypeMapperType {
  [key: string]: string;
}

const PageTypeMapper: PageTypeMapperType = {
  "top-designs": "Top Designs",
  "design-samples": "Design Samples",
  "design-sample": "Design Samples",
  normal: "Design Samples",
};
const SampleTypeMapper: PageTypeMapperType = {
  basic: "Basic ",
  standard: "Standard ",
  premium: "Premium ",
};

type PageProps = {
  searchParams: { [key: string]: string | undefined };
  params: {
    sample_id: string;
  };
};

export default async function Page({ params, searchParams }: PageProps) {
  const { sample_id } = params;
  const { category, sample_type } = searchParams;
  const title =
    category == "design-samples" || category == "design-sample"
      ? `${
          sample_type && (SampleTypeMapper[sample_type.toLowerCase()] ?? "Basic ")
        }Design Samples`
      : category
      ? PageTypeMapper[category]
      : "Top Designs";

  const res = await Designs.getDesignSamples({ category });
  const sampleRes = res?.data?.designSamples ?? [];
  const samples = 
  category == "design-samples" || category == "design-sample"
  ?(sampleRes as DesignSampleData[]).filter((item:DesignSampleData)=> sample_type?item.designPackage == sample_type?.toLowerCase():true )
  .sort((a, b) => a.order - b.order)
  :[...sampleRes].sort((a, b) => a.order - b.order);

  return (
    <>
      <main className="max-w-[1126px] mx-auto px-4">
        <BackHeader2 title={title} />
        <Suspense fallback={<SampleLoader />}>
          <SamplePageContainer
            category={category}
            sample_id={sample_id}
            samples={samples}
          />
        </Suspense>
      </main>
      <BottomBar />
    </>
  );
}
