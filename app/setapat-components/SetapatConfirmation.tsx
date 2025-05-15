/** @format */

import { ReactNode } from "react";
import Spinner from "../(home)/components/Spinner";

interface ConfirmationModalProps {
    isOpen?: boolean;
    onCancel: () => void;
    onContinue: () => void;
    showCancelButton?: boolean;
    title: ReactNode;
    description: ReactNode;
    loadingContinue?: boolean
}

export default function SetapatConfirmationModal(props: ConfirmationModalProps) {
    const { showCancelButton = true, loadingContinue, isOpen } = props;

    if (!isOpen) return null

    return (
        <div className="flex px-[14px] items-center justify-center w-full h-full bg-white bg-opacity-90 top-0 left-0 fixed z-[10000]">
            <div className="flex-1 max-w-[500px] mx-auto">
                <div className="bg-setapat-black text-white rounded-lg px-16 py-9 text-center">
                    <div className="sm:text-xl min-w-[200px] inline-block border-b pb-4 border-[#707070]">
                        {props.title}
                    </div>
                    <div className="text-sm sm:text-xl my-2 mb-5">
                        {props.description}
                    </div>
                    {showCancelButton && (
                        <button
                            onClick={props.onCancel}
                            className="bg-white w-10/12 mx-auto h-12 flex items-center justify-center text-base lg:text-xl text-black rounded-[7px]">
                            Cancel
                        </button>
                    )}
                </div>
                <div className="mt-7">

                    <button
                        onClick={props.onContinue}
                        disabled={loadingContinue}
                        className="h-12 disabled:opacity-50 sm:h-14 rounded-md bg-primary w-full flex items-center justify-center">
                        {loadingContinue
                            ? <Spinner />
                            :<span className="text-base lg:text-lg">Continue</span>
                        }
                    </button>

                </div>
            </div>
        </div>
    );
}
