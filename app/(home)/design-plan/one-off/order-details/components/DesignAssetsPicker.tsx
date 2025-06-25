/** @format */

import UploadIcon from "@/app/icons/upload";
import UploadDesignIcon from "@/app/icons/upload design";
import CustomModal from "@/app/(home)/components/shared/Modal";
import { ReactNode, useContext, useState } from "react";
import { UploadImage, UploadPreference } from "./UploadFiles";
import DesignSamplesPicker from "./DesignSamplesPicker";
import useDesignSamples from "../hooks/useDesignSamples";
import { OrderDetailsContext } from "../../context/OrderDetailsContext";
import ViewUploads, { UploadModal } from "@/app/(home)/orders/[order_id]/components/ViewUploads";
import useModal from "@/hooks/useModal";
import { AssetsKeys, ViewUploadModal } from "./ViewUploadsModal";

interface Props {
	readonly?: boolean;
}
interface AssetOptionsProps {
	handleClick: () => void;
	designUploads: number;
	title: string;
	icon: ReactNode;
}

function AssetOption({
	handleClick,
	designUploads,
	title,
	icon,
}: AssetOptionsProps) {
	return (
		<div className="flex items-center gap-[7px] lg:gap-4">
			<button
				onClick={handleClick}
				className="card-inner min-w-[175px] lg:min-w-[198px] rounded-md text-left sm:text-center flex items-center flex-1 px-[7px] lg:px-[14px] h-[34px] font-medium">
				{icon}
				<span className="ml-2 lg:text-[18px] text-[12px] sm:text-base font-normal">
					{title}
				</span>
			</button>
			{designUploads > 0 ? (
				<div className="flex-1 lg:pt-[5px]">
					<p className="text-[10px] leading-[1.25] lg:leading-[16px] lg:text-base font-normal">
						Uploaded
					</p>
					<p className="text-[10px] leading-[1.25] lg:leading-[16px] lg:text-base font-normal">
						({designUploads} Item{designUploads > 1 && "s"})
					</p>
				</div>
			) : (
				<div className="flex-1 lg:pt-[5px]">
					<p className="text-[10px] lg:w-[70%] w-[80%] leading-[1.25] lg:leading-[16px] sm:text-base font-normal my-[1px]">
						Upload images/pictures to be used in the design
					</p>
				</div>
			)}
		</div>
	);
}

export default function DesignAssetPicker(props: Props) {
	const [uploadImageModalOpen, setUploadImageModalOpen] = useState(false);
	const [uploadPrefModalOpen, setUploadPrefModalOpen] = useState(false);
	const [sampleModalOpen, setSampleModalOpen] = useState(false);
	const {
		designSamples: selectedDesignSamples,
		designUploads,
		designPreference,
	} = useContext(OrderDetailsContext);
	const { designSamples } = useDesignSamples();
	const closeSampleModal = () => {
		setSampleModalOpen(false);
	};
	const [uploadModalOpen,openUploadModal,closeUploadModal] = useModal(false)

	const handleOpenUploadImage = () => {
		if (!props.readonly) {
			setUploadImageModalOpen(true);
		}
	};
	const handleOpenPreference = () => {
		if (!props.readonly) {
			setUploadPrefModalOpen(true);
		}
	};
	const handleOpenPickSample = () => {
		if (!props.readonly) {
			setSampleModalOpen(true);
		}
	};

	const allUploads = selectedDesignSamples.length + designPreference.length + designUploads.length


	return (
		<>
			<ViewUploadModal
			  open={uploadModalOpen}
			  onClose={closeUploadModal}
			  readonly={props.readonly}
			//   designAssets={{
			// 	images:designUploads,
			// 	designSamples:selectedDesignSamples,
			// 	preferences:designPreference
			//   }}
			/>
			<UploadImage
				open={uploadImageModalOpen}
				closeModal={() => setUploadImageModalOpen(false)}
				uploads={[]}
			/>
			<UploadPreference
				open={uploadPrefModalOpen}
				closeModal={() => setUploadPrefModalOpen(false)}
				uploads={[]}
			/>
			<CustomModal
				isOpen={sampleModalOpen}
				closeModal={() => setSampleModalOpen(false)}
				theme="light">
				{designSamples ? (
					<DesignSamplesPicker
						designSamples={designSamples}
						closeModal={closeSampleModal}
					/>
				) : null}
				<div></div>
			</CustomModal>
			<div className="mb-[1px] mt-[7px] lg:flex lg:flex-col lg:gap-3 lg:mt-0 ">
				<AssetOption
					title="Upload Images"
					handleClick={handleOpenUploadImage}
					icon={
						<>
							<UploadIcon className="hidden lg:inline-block" />
							<UploadIcon className="lg:hidden" width={16} height={16} />
						</>
					}
					designUploads={designUploads.length}
				/>
				<AssetOption
					title="Upload Preferences"
					handleClick={handleOpenPreference}
					icon={
						<>
							<UploadIcon className="hidden lg:inline-block" />
							<UploadIcon className="lg:hidden" width={16} height={16} />
						</>
					}
					designUploads={designPreference.length}
				/>
				<AssetOption
					title="Select Design Samples"
					handleClick={handleOpenPickSample}
					icon={
						<>
							<span className="hidden md:inline-block">
								<UploadDesignIcon />
							</span>
							<span className="md:hidden">
								<UploadDesignIcon width={16} height={16} />
							</span>
						</>
					}
					designUploads={selectedDesignSamples.length}
				/>
				{allUploads > 0 && (
					<div className="py-2 my-2 border-y border-[#A8A8A8]">
						<AssetOption
							title="View Image Upload"
							handleClick={openUploadModal}
							icon={
								<>
									<span className="hidden md:inline-block">
										<i className="bi bi-eye-fill"/>
									</span>
									<span className="md:hidden">
										<i className="bi bi-eye-fill"/>
									</span>
								</>
							}
							designUploads={allUploads}
						/>
					</div>
				)}
			</div>
		</>
	);
}
