/** @format */

import { OneOffOrderContext } from "@/app/contexts/one-off-order/OneOffOrderContext";
import { useContext, useMemo, useState } from "react";
import { PagesField } from "./components";
import { BackHeader2 } from "@/app/(home)/components/shared/BackHeader";
import PageSetupTerms from "./PageSetupTerms";
import PageSetupPreviewModal from "./PageSetupPreview";
import PageSetupForm from "./PageSetupForm";
import ConfirmationModal from "../PackageModal";
import Footer from "@/app/(home)/Footer";
import useModal from "@/hooks/useModal";
import Link from "next/link";

interface Props {
  closeModal: () => void;
}

export default function PageSetupModal(props: Props) {
  const [previewOpen, setPreviewOpen] = useState(false);
  const {
    pageSetup,
    addPage,
    addPages,
    newOrder,
    showPageErr,
    setShowPageErr,
  } = useContext(OneOffOrderContext);

  const applySizeChanges = () => {
    props.closeModal();
  };

  const addExtraPage = () => {
    if (newOrder.class.toLowerCase() === "a1") {
      const fourPageSetup = new Array(2).fill(pageSetup[0]);
      addPages(fourPageSetup);
      return;
    }
    addPage(pageSetup[0]);
  };

  const pages = useMemo(() => pageSetup, [pageSetup]);

  return (
    <>
      {showPageErr && (
        <ConfirmationModal
          title="No Multi Page"
          description="Brochure, Programme & Jotter designs can’t be added to other pages, do select them differently as a single order one at a time."
          onCancel={() => {}}
          showCancelButton={false}
          onContinue={() => setShowPageErr(false)}
        />
      )}
      <div className="fixed pt-[60px] lg:pt-[80px] overflow-auto top-0 z-[900] h-full w-full bg-white left-0">
        <div className="w-full px-4 main-container lg:px-0">
          <div className="mt-[13px] lg:mt-[20px]">
            <BackHeader2 title="Page Setup" action={props.closeModal} />
          </div>

          {newOrder.class !== "A1" &&
            pages.map((page, pageIndex) => (
              <div
                key={pageIndex}
                className="max-w-[650px] mx-auto lg:pl-4 lg:pr-3"
              >
                <PageSetupForm
                  pageNumber={pageIndex + 1}
                  pageIndex={pageIndex}
                  key={`page-setup-${pageIndex}`}
                />
              </div>
            ))}
          {newOrder.class === "A1" && (
            <PageSetupForm pageIndex={0} pageNumber={1} />
          )}

          <div className="lg:max-w-[625px] mx-auto  my-[10px] lg:my-[14px]">
            <div className="h-[1px] lg:ml-2 bg-[#A8A8A8] mt-2 mb-1"></div>
            <div className="flex items-center gap-4 pl-2 text-sm font-bold lg:justify-between lg:gap-2 sm:text-base lg:pl-4">
              <div className="flex-[4] w-full lg:flex-[2]">
                <PagesField pages={pageSetup.length} addPage={addExtraPage} />
              </div>
              {newOrder.class.toLowerCase() === "a1" && (
                <div className="flex-[1] pt-5 font-normal md:flex-[2]">
                  <p className="text-[12px] lg:text-[18px] leading-[12px] lg:leading-[22px] text-right lg:text-left">
                    Multiples <br />
                    of 2 Pages
                  </p>
                </div>
              )}
            </div>
            <div className="lg:pl-3">
              <PageSetupTerms
                pages={pageSetup.length}
                applySetup={applySizeChanges}
                seePreview={() => setPreviewOpen(true)}
              />
            </div>
          </div>
        </div>
        <Footer />
      </div>

      <PageSetupPreviewModal
        appyChange={applySizeChanges}
        isOpen={previewOpen}
        closeModal={() => setPreviewOpen(false)}
      />
    </>
  );
}
