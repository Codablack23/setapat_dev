/** @format */

import MessageBox from "./order-chatroom/MessageBox";
import MessageBar from "./order-chatroom/MessageBar";
import { OrderDetailContext } from "@/app/contexts/OrderContext";
import { useContext } from "react";
import useModal from "@/hooks/useModal";
import ChevronDown from "@/app/icons/chevron-down";

export default function OrderChatRoom() {
	const [chatExpanded, , , toggleExpand] = useModal(false)
	const { order } = useContext(OrderDetailContext);

	return (
		<div className="lg:mt-[51px] mt-[39px]">
			<p className="lg:text-base px-4 lg:px-0 text-[14px] mb-[0px] lg:mb-[10px] text-xs font-bold">
				Order Chat Room Here
			</p>
			{chatExpanded ? (
				<div className={`fixed rounded-t-lg lg:w-[30.9%] bg-white w-full right-0 px-4 md:px-0 lg:right-[9%] z-[100] bottom-0 h-[85vh]`}>
					<div className=" bg-[#F0F0F0]">
						<header className="bg-setapat-black text-white flex w-full items-center pl-[14px] pr-[18px] lg:px-4 justify-between rounded-t-lg h-6 lg:h-[45px]">
							<p className="text-xs uppercase lg:text-base">MESSAGING</p>
							<button onClick={toggleExpand} className={`lg:pr-[12px]`}>
								<ChevronDown fillColor="#fff" className="hidden lg:inline-block" />
								<ChevronDown
									fillColor="#fff"
									width={12}
									height={7}
									className="lg:hidden"
								/>
							</button>
						</header>
						<div className="rounded-t-lg ">
							<div className="h-[69vh] overflow-y-auto">
								<MessageBox />
							</div>
							{order && (!order.completed || !!order.activeEdit) && <MessageBar />}
						</div>
					</div>
				</div>
			) : (
				<div className="bg-[#F0F0F0] rounded-t-lg">
					<header className="bg-setapat-black text-white flex w-full items-center pl-[14px] pr-[18px] lg:px-4 justify-between rounded-t-lg h-6 lg:h-[45px]">
						<p className="text-xs uppercase lg:text-base">MESSAGING</p>
						<button onClick={toggleExpand} className={`rotate-180 lg:pr-[12px]`}>
							<ChevronDown fillColor="#fff" className="hidden lg:inline-block" />
							<ChevronDown
								fillColor="#fff"
								width={12}
								height={7}
								className="lg:hidden"
							/>
						</button>
					</header>
					<div className="max-h-[55vh] overflow-y-auto w-full">
						<MessageBox />
					</div>
					{order && (!order.completed || !!order.activeEdit) && <MessageBar />}
				</div>
			)}
		</div>
	);
}
