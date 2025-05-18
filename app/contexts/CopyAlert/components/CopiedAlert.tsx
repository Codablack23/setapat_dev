/** @format */

import { DateTime } from "luxon";
import { ReactNode, useEffect } from "react";


interface CustomCopiedAlertProps{
	message?:ReactNode
	closeAlert:()=>void
}

export function CustomCopiedAlert(props:CustomCopiedAlertProps) {

	const now = DateTime.now()
	const delayDate = now.plus({seconds:5})

	

	 useEffect(() => {
        // Start the close timer
        const timeout = setTimeout(() => {
            props.closeAlert();
        }, 3000);

        // Trigger animation after mount

        return () => {
            clearTimeout(timeout);
        };
    }, [props.closeAlert]);

	return (
		<div className="flex items-center justify-center w-full gap-2 mx-auto top-5">
			<div>
				<button className="card-inner-2 bg-white shadow-lg inline-flex lg:min-w-[426px] min-w-[175px] items-center rounded-lg px-4 h-8 lg:h-11">
					<span className="text-sm font-normal lg:text-base">
						{props.message ?? <span>Order number copied!</span>}
					</span>
				</button>
			</div>
		</div>
	);
}
