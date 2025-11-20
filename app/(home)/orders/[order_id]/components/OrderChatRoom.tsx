/** @format */

import MessageBar from "./order-chatroom/MessageBar";
import { OrderDetailContext } from "@/app/contexts/OrderContext";
import { useContext, useEffect, useRef } from "react";
import useModal from "@/hooks/useModal";
import ChevronDown from "@/app/icons/chevron-down";
import ChatList from "./order-chatroom/ChatList";
import { ChatContext } from "@/app/contexts/ChatContext";
import { Skeleton } from "antd";
import MicIcon2 from "@/app/icons/mic-2";
import AttachmentPin from "@/app/icons/file-attachment";

function MessageBox() {
	const chatListContainer = useRef<HTMLDivElement>(null);
	const chatListRef = useRef<HTMLDivElement>(null);

	const [chatExpanded, , , toggleExpand] = useModal(false);
	const { order } = useContext(OrderDetailContext);
	const { chats, loadingChats } = useContext(ChatContext);

	useEffect(() => {
		const scrollHeight = chatListRef.current?.scrollHeight as number;
		chatListRef.current?.scrollBy(0, scrollHeight + 10);
	}, [chats]);

	if (loadingChats) {
		return (
			<div
				ref={chatListContainer}
				className="bg-[#F0F0F0] flex items-center px-4 lg:h-[70px]">
				<i className="text-[#A8A8A8] text-xs lg:text-base">Loading Chats...</i>
				<button type="submit" disabled className="ml-auto">
					<AttachmentPin
						className="hidden md:inline-block"
						height={26}
						width={26}
						fillColor="#A8A8A8"
					/>
					<AttachmentPin
						fillColor="#A8A8A8"
						className="md:hidden"
						height={24}
						width={20}
					/>
				</button>
				<button type="submit" disabled className="">
					<MicIcon2
						width={24}
						className="md:hidden"
						fillColor={"#a8a8a8"}
						height={24}
					/>
					<MicIcon2
						className="hidden md:inline-block"
						fillColor={"#a8a8a8"}
						height={28}
						width={28}
					/>
				</button>
			</div>
		);
	}

	if (chatExpanded) {
		return (
			<>
				<div className="fixed left-0 top-[100px] h-full w-full z-[100] bg-white lg:hidden" />
				<div className="fixed rounded-t-lg lg:w-[30.9%] w-full bg-transparent right-0 lg:right-[9%] top-0 z-[100] h-full flex flex-col pt-[100px] pb-[51px] md:pb-0 px-4 md:px-0 overflow-hidden">
					<header className="bg-setapat-black text-white flex items-center justify-between pl-[14px] pr-[18px] lg:px-4 rounded-t-lg h-6 lg:h-[45px]">
						<p className="text-xs uppercase lg:text-base">MESSAGING</p>
						<button onClick={toggleExpand} className="lg:pr-[12px]">
							<ChevronDown
								fillColor="#fff"
								className="hidden lg:inline-block"
							/>
							<ChevronDown
								fillColor="#fff"
								width={12}
								height={7}
								className="lg:hidden"
							/>
						</button>
					</header>

					{/* Chat List: scrollable area */}
					<div
						ref={chatListRef}
						className="flex-1 overflow-x-hidden overflow-y-auto scroll-smooth bg-[#F0F0F0]">
						{loadingChats ? <ChatLoader /> : <ChatList />}
					</div>

					{/* Message Bar: sticky to bottom */}
					{order && (order.status != "COMPLETED" || !!order.active_edit) && (
						<div className="bg-[#F0F0F0]">
							<MessageBar />
						</div>
					)}
				</div>
			</>
		);
	}

	return (
		<div ref={chatListContainer} className="bg-[#F0F0F0] rounded-t-lg">
			{!loadingChats && chats.length > 0 && (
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
			)}
			{chats.length > 0 && (
				<div
					ref={chatListRef}
					className="max-h-[55vh] overflow-x-hidden scroll-smooth bg-[#F0F0F0] overflow-y-auto w-full">
					{loadingChats ? <ChatLoader /> : <ChatList />}
				</div>
			)}
			{order && (order.status != "COMPLETED" || !!order.active_edit) && (
				<MessageBar />
			)}
		</div>
	);
}

function ChatLoader() {
	return (
		<div className="p-4 space-y-3">
			<div className="w-[80%]">
				<Skeleton.Button active block style={{ height: "50px" }} />
			</div>
			<div className="ml-auto w-[80%]">
				<Skeleton.Button active block style={{ height: "50px" }} />
			</div>
			<div className="w-[80%]">
				<Skeleton.Button active block style={{ height: "50px" }} />
			</div>
			<div className="ml-auto w-[80%]">
				<Skeleton.Button active block style={{ height: "50px" }} />
			</div>
		</div>
	);
}

export default function OrderChatRoom() {
	return (
		<div id="chatroom" className="lg:mt-[51px] mt-[39px]">
			<p className="lg:text-base px-4 lg:px-0 text-[14px] mb-[0px] lg:mb-[10px] text-xs font-bold">
				Order Chat Room Here
			</p>
			<MessageBox />
		</div>
	);
}
