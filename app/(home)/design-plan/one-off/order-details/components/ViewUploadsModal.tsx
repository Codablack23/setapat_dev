/** @format */

import ArrowLeftIcon from "@/app/icons/arrow-left";
import { DesignAssets } from "@/lib/interfaces";
import { useContext, useEffect, useState } from "react";
import { Image } from "antd";
import ArrowRightIcon from "@/app/icons/arrow-right";
import { BackHeader2 } from "@/app/(home)/components/shared/BackHeader";
import DownloadButtton from "@/app/setapat-components/DownloadBtn";
import { v4 } from "uuid";
import { remove } from "lodash";
import { OrderDetailsContext } from "../../context/OrderDetailsContext";
import { UploadImage, UploadPreference } from "./UploadFiles";
import CustomModal from '@/app/(home)/components/shared/Modal';
import useModal from "@/hooks/useModal";
import useDesignSamples from "../hooks/useDesignSamples";
import DesignSamplesPicker from "./DesignSamplesPicker";
import ConfirmationModal from "../../components/PackageModal";

export type AssetsKeys = "images" | "preferences" | "designSamples";

interface UploadProps {
    src: string;
    total: number;
    index: number;
    removeUpload: () => void;
    addUpload: () => void;
}
interface Props {
    designAssets: DesignAssets;
    openModal: () => void;

}
interface UploadModalProps {
    open: boolean;
    onClose: () => void;
}
interface HeaderProps {
    activeTab: string;
    changeTab: (tab: string) => void;
}
const tabs = [
    { label: "Image", value: "images" },
    { label: "Preference", value: "preferences" },
    { label: "Design Sample", value: "designSamples" },
];
function UploadsHeader(props: HeaderProps) {
    return (
        <header className="flex w-full items-stretch gap-[1px] sm:gap-2">
            {tabs.map((tab) => (
                <div className="items-center justify-center flex-1" key={tab.value}>
                    <button
                        onClick={() => props.changeTab(tab.value)}
                        className={`flex flex-col lg:pt-2 items-center justify-center border-b-8 ${props.activeTab === tab.value
                                ? "border-[#FFCC00] text-black"
                                : "border-gray-300 text-[#A8A8A8]"
                            }  w-full bg-grey-100 h-[48px] lg:h-[69px] leading-3 lg:leading-[18px] uppercase text-xs lg:text-lg`}>
                        <p className="leading-[14px]">{tab.label}</p>
                        <p>UPLOAD</p>
                    </button>
                </div>
            ))}
        </header>
    );
}
const EmptyUpload = ({ addUpload }: { addUpload: () => void }) => (
    <>
        <div className="h-[341px] flex items-center justify-center  flex-col lg:h-[427px] lg:w-[427px] mx-auto rounded-md shadow-md relative">
            <div className="lg:hidden pt-[23px]">
                <Image
                    height={"285px"}
                    width={"283px"}
                    className="object-cover object-top "
                    src="/empty-order.svg"
                    alt="empty-upload"
                    preview={false}
                />
            </div>
            <div className="hidden lg:block">
                <Image
                    height={"385px"}
                    width={"383px"}
                    className="object-cover object-top "
                    src="/empty-order.svg"
                    alt="empty-upload"
                    preview={false}
                />
            </div>
            <div className="bg-setapat-black lg:bg-black text-white px-[6px] w-[48px] h-[12px] lg:w-[66px] lg:h-[42px] lg:px-4 absolute bottom-2 rounded-md left-2 text-xs lg:text-lg flex items-center justify-center mx-auto">
                0/0
            </div>
        </div>
        <div className="mt-6 lg:mt-3 items-center gap-x-[14px] lg:gap-x-[100px] justify-between">
            <div className="">
                <button onClick={addUpload} className="flex items-center justify-center w-full h-6 text-sm rounded-lg lg:h-12 md:text-lg bg-primary">
                    Add
                </button>
            </div>
        </div>
    </>
);

const UploadItem = (props: UploadProps) => {

    const [confirmationOpen, openConfirmation, closeConfirmation] = useModal()

    return (
        <>
            {confirmationOpen && (
                <ConfirmationModal
                    onCancel={closeConfirmation}
                    onContinue={props.removeUpload}
                    title={"Remove Upload"}
                    description={"Are you sure you want to remove this upload file?"}
                />
            )}
            <div className="sm:w-[80%] lg:w-full mx-auto">
                <div className="h-[340px] lg:h-[427px] lg:w-[427px] card px-[6px] pb-[17px] pt-[11px] flex lg:mx-auto lg:items-center lg:justify-center flex-col bg-white relative rounded-md">
                    <div className="lg:hidden">
                        <Image
                            height={"316px"}
                            width={"100%"}
                            className="object-contain rounded-md"
                            src={props.src}
                            alt="empty-upload"
                            preview={false}
                        />
                    </div>
                    <div className="hidden lg:block">
                        <Image
                            height={"411px"}
                            width={"100%"}
                            className="object-contain rounded-md"
                            src={props.src}
                            alt="empty-upload"
                            preview={false}
                        />
                    </div>
                    <div className="bg-black card text-white h-[14px] sm:h-9 sm:w-14 w-7 items-center justify-center flex absolute bottom-4 rounded-md left-3 text-[10px] sm:text-base">
                        {props.index}/{props.total}
                    </div>
                </div>
                <div className="flex mt-6 lg:mt-3 items-center gap-x-[14px] lg:gap-x-[100px] justify-between">
                    <div className="flex-1">
                        <button onClick={openConfirmation} className="flex items-center justify-center w-full h-6 text-sm text-white rounded-lg lg:h-12 md:text-lg bg-setapat-black">
                            Remove
                        </button>
                    </div>
                    <div className="flex-1">
                        <button onClick={props.addUpload} className="flex items-center justify-center w-full h-6 text-sm rounded-lg lg:h-12 md:text-lg bg-primary">
                            Add
                        </button>
                    </div>
                </div>
            </div>
        </>
    );
};

export function ViewUploadModal(props: UploadModalProps) {
    const { designSamples } = useDesignSamples();
    const [imageUploadOpen, openImageUpload, closeImageUpload] = useModal()
    const [prefUploadOpen, openPrefUpload, closePrefUpload] = useModal()
    const [designSampleUploadOpen, openSampleModal, closeSampleModal] = useModal()

    const {
        designSamples: selectedDesignSamples,
        designUploads,
        designPreference,
        updateDesignPreference,
        updateDesignUploads,
        updateDesignSamples
    } = useContext(OrderDetailsContext);

    const [currentItem, setCurrentItem] = useState(0);
    const [activeTab, setActiveTab] = useState(tabs[0].value);

    const designAssets: DesignAssets = {
        images: designUploads,
        designSamples: selectedDesignSamples,
        preferences: designPreference,
    }

    const activeUploads = designAssets[activeTab as AssetsKeys];

    const uploads = activeUploads && activeUploads.length > 0 ? activeUploads : []

    const next = () => {
        if (currentItem < uploads.length - 1) {
            setCurrentItem(currentItem + 1);
        }
    };
    const prev = () => {
        if (currentItem > 0) {
            setCurrentItem(currentItem - 1);
        }
    };

    useEffect(() => {
        setCurrentItem(0);
    }, [activeTab]);


    const addUpload = () => {
        const tab = activeTab as AssetsKeys
        if (tab == "designSamples") return openSampleModal();
        if (tab === "preferences") return openPrefUpload();
        openImageUpload()
    }
    const removeUpload = (id: number) => {

        const filteredSamples = selectedDesignSamples.filter((_, index) => index != id)
        const filteredPreferences = designPreference.filter((_, index) => index != id)
        const filteredUploads = designUploads.filter((_, index) => id != index)

        console.log({
            id,
            filteredPreferences,
            designPreference,
            filteredSamples,
            selectedDesignSamples,
            filteredUploads,
            designUploads,
        })
        const tab = activeTab as AssetsKeys
        if (tab === "designSamples") return updateDesignSamples(filteredSamples);
        if (tab === "preferences") return updateDesignPreference(filteredPreferences);
        updateDesignUploads(filteredUploads)
    }


    if (!props.open) return null;
    return (
        <>
            <div className="fixed top-0 pt-[70px] left-0 w-full z-[100] h-full bg-white px-4">
                <div className="main-container">
                    <BackHeader2 action={props.onClose} title="VIEW IMAGE UPLOADS" />
                    <div className="max-w-[756px] mx-auto">
                        <UploadsHeader changeTab={setActiveTab} activeTab={activeTab} />
                        <div className="relative mt-8">
                            <button
                                onClick={prev}
                                className="absolute z-50 flex items-center justify-center w-[36px] h-[48px] lg:h-10 lg:w-10 rounded-full top-32 lg:top-40 left-0 lg:left-16 bg-[#ffffff6b] lg:bg-[#ffcc00]">
                                <ArrowLeftIcon
                                    iconColor={currentItem > 0 ? "#000000" : "#A8A8A8"}
                                />
                            </button>
                            <button
                                onClick={next}
                                className="absolute z-50 flex items-center justify-center w-[36px] h-[48px] lg:h-10 lg:w-10 rounded-full top-32 lg:top-40 right-0 lg:right-16 bg-[#ffffff6b] lg:bg-[#ffcc00]">
                                <ArrowRightIcon
                                    iconColor={
                                        currentItem < uploads.length - 1 ? "#000000" : "#A8A8A8"
                                    }
                                />
                            </button>
                            {uploads.length > 0 ? (
                                <UploadItem
                                    src={uploads[currentItem]}
                                    index={currentItem + 1}
                                    removeUpload={() => removeUpload(currentItem)}
                                    total={uploads.length}
                                    addUpload={addUpload}
                                />
                            ) : (
                                <>
                                    <EmptyUpload addUpload={addUpload} />
                                </>
                            )}
                        </div>
                    </div>
                </div>
            </div>
            <UploadImage
                open={imageUploadOpen}
                closeModal={closeImageUpload}
                uploads={[]}
            />
            <UploadPreference
                open={prefUploadOpen}
                closeModal={closePrefUpload}
                uploads={[]}
            />
            <CustomModal
                isOpen={designSampleUploadOpen}
                closeModal={closeSampleModal}
                theme="light">
                {designSamples ? (
                    <DesignSamplesPicker
                        designSamples={designSamples}
                        closeModal={closeSampleModal}
                    />
                ) : null}
                <div></div>
            </CustomModal>
        </>
    );
}