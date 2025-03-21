/** @format */

"use client";

import CustomModal from "@/app/(home)/components/shared/Modal";
import { useContext, useState } from "react";
import AdjustDesignExtra from "./AdjustDesignExtra";
import DesignBriefForm from "./DesignBriefForm";
import DesignAssetPicker from "./DesignAssetsPicker";
import DesignExtraSelector from "./DesignExtraSelector";
import DesignOrderSummary from "./DesignOrderSummary";
import ContinueButton from "./ContinueButton";
import { OrderDetailsContext } from "../../context/OrderDetailsContext";
import { PageSetupDetailCard } from "@/app/(home)/components/PageSetupDetailCard";
import SetapatLoader from "@/app/setapat-components/SetapatLoader";


interface Data {
	[key: string]: any;
}

export default function AddDesignBrief() {
	const {
		designBrief,
		designExtras,
		updateDesignExtras,
		submitting,
		pageSetup,
	} = useContext(OrderDetailsContext);

	const [currentDesignExtra, setCurrentDesignExtra] = useState<Data | null>(
		null,
	);
	const [modalOpen, setModalOpen] = useState(false);

	//function for selecting which design extra option a user wants to add to his design order and pop up a modal for adding details for the specific extra
	const handleSelect = (extraDetails: Data) => {
		const unit = extraDetails.defaultUnit;
		const id = designExtras.length + 1;

    //function for selecting which design extra option a user wants to add to his design order and pop up a modal for adding details for the specific extra
    const handleSelect=(extraDetails:Data)=>{
        const unit = extraDetails.defaultUnit
        const id = designExtras.length + 1
        setCurrentDesignExtra({...extraDetails,id,unit})
        updateDesignExtras([...designExtras,{...extraDetails,id,unit}])
        setModalOpen(true)
    }

    //for updating the global design extras and the currently choosen design extras
    const updateDesignExtra=(designExtra:Data)=>{
        setCurrentDesignExtra(designExtra)
        const updatedDesignExtra = designExtras.map(extra=>{
            if(extra.id !== designExtra.id) return extra
            return designExtra
        })
        updateDesignExtras(updatedDesignExtra)
    }

    const isValid = designBrief.trim().length > 1  && designBrief.length > 80

    return(
        <>
        {submitting && (<SetapatLoader/>)}
        <div className="grid lg:grid-cols-8 gap-8 my-2 sm:my-8">
		setCurrentDesignExtra({ ...extraDetails, id, unit });
		updateDesignExtras([...designExtras, { ...extraDetails, id, unit }]);
		setModalOpen(true);
	};

	//for updating the global design extras and the currently choosen design extras
	const updateDesignExtra = (designExtra: Data) => {
		console.log(designExtra);
		setCurrentDesignExtra(designExtra);
		const updatedDesignExtra = designExtras.map((extra) => {
			if (extra.id !== designExtra.id) return extra;
			return designExtra;
		});
		updateDesignExtras(updatedDesignExtra);
	};

	const isValid = designBrief.trim().length > 1 && designBrief.length > 80;

	return (
		<div className="grid lg:grid-cols-8 gap-8 my-2 sm:my-8">
			{/* ===>===>===> DESIGN BRIEF DETAILS ===>===>===> */}
			<div className="w-full col-span-4">
				<DesignBriefForm />
				<PageSetupDetailCard {...pageSetup[0]} pages={1} />
				<DesignAssetPicker />
				<div className="lg:hidden">
					<ContinueButton isValid={isValid} />
				</div>

				<DesignExtraSelector handleSelect={handleSelect} />

				<CustomModal
					title={<p className="lg:p-0 lg:m-0">RESIZE PAGE SETUP</p>}
					isOpen={modalOpen}
					theme="light"
					closeModal={() => setModalOpen(false)}>
					{currentDesignExtra && (
						<AdjustDesignExtra
							designExtra={currentDesignExtra}
							updateDesignExtra={updateDesignExtra}
							closeModal={() => setModalOpen(false)}
						/>
					)}
				</CustomModal>
			</div>

			<div></div>

			{/* ===>===>ORDER SUMMARY ON DESIGN BRIEF ===>===> */}
			<div className="hidden sm:block my-20 col-span-3  md:my-1">
				<DesignOrderSummary />
			</div>
		</div>
        </>
	);
}
