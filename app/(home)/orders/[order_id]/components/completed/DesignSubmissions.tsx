import { OrderSubmissionNavigator } from "@/app/(home)/orders/components/OrderHistoryDetailedCard";
import ArrowLeftIcon from "@/app/icons/arrow-left";
import ArrowRightIcon from "@/app/icons/arrow-right";
import { UploadItem } from "./UploadItem";
import { DesignPage, FileVariant, OrderSubmissions, PageSetUp } from "@/lib/interfaces";
import { useContext, useMemo, useState } from "react";
import { OrderDetailContext } from "@/app/contexts/OrderContext";
import { ORDER_FORMATS } from "@/lib/constants";

interface DesignSubmissionsProps {
    submission: OrderSubmissions
}

type SubmissionsIncludingResize = Omit<DesignPage, "revisionCount" | "revisions" | "resize"> & {
    isResize?: boolean,
    designPage?: number,
    resizeCount?: number,
}

export default function DesignSubmissions({ submission }: DesignSubmissionsProps) {

    const { order } = useContext(OrderDetailContext)
    const [pageIndex, setPageIndex] = useState(0)
    const [currentIndex, setCurrentIndex] = useState(0)

    const submissionFilesWithResize = useMemo(() => {
        const submissionsIncludingResize: SubmissionsIncludingResize[] = submission.design

        submission.design.forEach(design => {
            submissionsIncludingResize.push(design)
            if (design.resize && design.resize.length > 0) {
                design.resize.forEach(resize => {
                    submissionsIncludingResize.push({
                        pageNumber: design.pageNumber,
                        files: resize.files,
                        isResize: true,
                        resizeCount: resize.pageNumber
                    })
                })
            }
        })
        return submissionsIncludingResize;
    }, [submission])



    const [pageSubmissionDesign, pageSubmissionFiles] = useMemo(() => {
        const firstPage = submissionFilesWithResize[0]
        const currentPageSubmission = submissionFilesWithResize[pageIndex]

        if (!currentPageSubmission) return [firstPage, firstPage.files];
        return [currentPageSubmission, currentPageSubmission.files];

    }, [submissionFilesWithResize, pageIndex])

    const orderFormat = useMemo(() => {
        return ORDER_FORMATS[order ? order.designPackage : "basic"].filter(format => Object.keys(pageSubmissionFiles).includes(format))
    }, [order, pageSubmissionFiles])

    const currentFormat = useMemo(() => {
        const submissionIndex = orderFormat[currentIndex]
        return pageSubmissionFiles[submissionIndex]
    }, [currentIndex, orderFormat, pageSubmissionFiles])


    const next = () => {
        if (currentIndex < orderFormat.length) {
            setCurrentIndex(currentIndex + 1)
        }
    }
    const prev = () => {
        if (currentIndex > 0) {
            setCurrentIndex(currentIndex - 1)
        }
    }
    const nextPage = () => {
        if (pageIndex < submission.design.length) {
            setPageIndex(pageIndex + 1)
        }
    }
    const prevPage = () => {
        if (pageIndex > 0) {
            setPageIndex(pageIndex - 1)
        }
    }



    return (
        <>
            <div className={"relative"}>
                <div className="">
                    <OrderSubmissionNavigator
                        format={orderFormat[currentIndex]}
                        page={pageSubmissionDesign.isResize ? `${pageSubmissionDesign.designPage} (Resize - ${pageSubmissionDesign.pageNumber})`:pageSubmissionDesign.pageNumber}
                        nextPage={nextPage}
                        prevPage={prevPage}
                    />
                </div>
                <div className="flex items-center justify-between ">
                    <button
                        onClick={prev}
                        className="flex items-center justify-center absolute w-[36px] h-[48px] lg:h-10 lg:w-10 rounded-full z-[500] top-44 lg:top-56 left-0 lg:-left-12 bg-[#e0dcdca1] lg:bg-[#ffcc00]">
                        <ArrowLeftIcon iconColor={currentIndex > 0 ? "#000000" : "#A8A8A8"} />
                    </button>
                    <button
                        onClick={next}
                        className="flex items-center absolute justify-center w-[36px] h-[48px] lg:h-10 lg:w-10 rounded-full top-44 z-[500] lg:top-56 right-0 lg:-right-12 bg-[#e0dcdca1] lg:bg-[#ffcc00]">
                        <ArrowRightIcon
                            iconColor={currentIndex < orderFormat.length - 1 ? "#000000" : "#A8A8A8"}
                        />
                    </button>
                </div>
                <div className="mx-auto lg:w-full">
                    <UploadItem
                        pageSetup={
                            order?.pageSetup.find(currentPage => currentPage.pageNumber == pageIndex) as PageSetUp
                        }
                        src={orderFormat[currentIndex] !== "pdf" ? currentFormat.url : "/icons/documents.svg"}
                        index={orderFormat.length > 0 ? currentIndex + 1 : 0}
                        fileName={currentFormat.name}
                        total={orderFormat.length}
                        format={orderFormat[currentIndex]}
                    />
                </div>
            </div>
        </>
    )
}