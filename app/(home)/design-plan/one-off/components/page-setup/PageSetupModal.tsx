import { OneOffOrderContext } from "@/app/contexts/one-off-order/OneOffOrderContext";
import { useContext, useState,} from "react";
import { PagesField } from "./components";
import { BackHeader2 } from "@/app/(home)/components/shared/BackHeader";
import PageSetupTerms from "./PageSetupTerms";
import PageSetupPreviewModal from "./PageSetupPreview";
import PageSetupForm from "./PageSetupForm";
import ConfirmationModal from "../PackageModal";


interface Props {
    closeModal:()=>void;
}

export default function PageSetupModal(props: Props) {
    const [previewOpen,setPreviewOpen] = useState(false);
    const {pageSetup,addPage,addPages,newOrder,showPageErr,setShowPageErr} = useContext(OneOffOrderContext);

    const applySizeChanges = ()=>{
        props.closeModal();
    }

    const addExtraPage = ()=>{
        if(newOrder.class.toLowerCase() === "a1"){
            const fourPageSetup = new Array(4).fill(pageSetup[0])
            addPages(fourPageSetup);
            return;
        }
        addPage(pageSetup[0]);
    }

    // const pageCount = newOrder.class.toLowerCase() === "a1" ? 4 : pageSetup.length

    return (
        <>
        {showPageErr && (
            <ConfirmationModal
                title="No Multi Page"
                description="Brochure, Programme & Jotter designs can’t be added to other pages, do select them differently as a single order one at a time."
                onCancel={()=>{}}
                showCancelButton={false}
                onContinue={()=>setShowPageErr(false)}
            />
        )}
        <div className="fixed pt-[60px] pb-12 sm:pt-[80px] overflow-auto top-0 z-[900] h-full w-full bg-white left-0">
            <div className="main-container px-4">
                    <BackHeader2 title="Page Setup" action={props.closeModal}/>
                    {newOrder.class !=="A1" && pageSetup.map((page,pageNumber)=>(
                        <PageSetupForm
                            pageNumber={pageNumber + 1}
                            key={`page-setup-${page}`}
                        />
                    ))}
                    {newOrder.class ==="A1" &&
                        (<PageSetupForm
                            pageNumber={1}
                        />
                    )}

                    <div className="max-w-[650px] mx-auto">
                        <div className="pl-2 sm:pl-3 flex my-[7px] mx-auto sm:my-[14px] items-center gap-4 text-sm sm:text-base font-bold">
                            <div className="flex-[5] md:flex-1">
                                <PagesField
                                    pages={pageSetup.length}
                                    addPage={addExtraPage}
                                />
                            </div>
                            { newOrder.class.toLowerCase() === "a1" && (
                                <div className="flex-[5] pt-5 font-normal md:flex-1">
                                    <p>Multiples <br />of 4 Pages</p>
                                </div>
                            )}
                        </div>
                        <PageSetupTerms
                            pages={pageSetup.length}
                            applySetup={applySizeChanges}
                            seePreview={()=>setPreviewOpen(true)}
                        />
                    </div>
                </div>
            </div>
            <PageSetupPreviewModal appyChange={applySizeChanges} isOpen={previewOpen} closeModal={()=>setPreviewOpen(false)}/>
        </>
    )
}