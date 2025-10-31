/** @format */

import { useState } from "react";
import { ContextProvider } from "..";
import {
	CopyContext,
	CopyAlertObject,
	AlertOptions,
	CopyAlertType,
} from "./CopyContext";
import { v4 } from "uuid";
import { CustomCopiedAlert } from "./components/CopiedAlert";

export default function AlertProvider({ children }: ContextProvider) {
	const [alerts, setAlerts] = useState<CopyAlertObject[]>([]);

	const openCopyAlert = (alertOptions?: AlertOptions) => {
		setAlerts((prev) => {
			return [...prev, { id: v4(), ...alertOptions, start: Date.now() }];
		});
	};

	const closeAlert = (alertId: string) => {
		setAlerts((prev) => prev.filter((alert) => alert.id !== alertId));
	};

	return (
		<CopyContext.Provider value={{ alerts, openCopyAlert }}>
			{children}
			<div className="fixed z-[1000000] top-4 left-0 w-full">
				<ul className="flex flex-col-reverse flex-1 w-full gap-y-4">
					<>
						{alerts.map((alert) =>
							alert.type == CopyAlertType.COPY ? (
								<CustomCopiedAlert
									key={alert.id}
									message={alert.message}
									//    start={alert.start}
									//    seconds={alert.seconds}
									closeAlert={() => closeAlert(alert.id)}
								/>
							) : (
								<CustomCopiedAlert
									key={alert.id}
									message={alert.message}
									//    start={alert.start}
									//    seconds={alert.seconds}
									closeAlert={() => closeAlert(alert.id)}
								/>
							),
						)}
					</>
				</ul>
			</div>
		</CopyContext.Provider>
	);
}
