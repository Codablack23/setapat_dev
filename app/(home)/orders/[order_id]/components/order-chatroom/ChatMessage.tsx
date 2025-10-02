/** @format */

import Spinner from "@/app/(home)/components/Spinner";
import { AuthContext } from "@/app/contexts/AuthContext";
import MessageErrorIcon from "@/app/icons/error";
import { ChatMessageProps } from "@/lib/interfaces";
import { getFormattedTimeStamp } from "@/utils/helpers";
import { useContext } from "react";

export default function ChatMessage(props: ChatMessageProps) {
	const {user} = useContext(AuthContext)
	const messageTime = getFormattedTimeStamp(props.created_at ?? "");

	if ( props.sender.id === user?.id) {
		return (
			<li
				key={props.id}
				className="relative flex justify-end my-2 pr-[0px] lg:pr-[12px]">
				<div className="chat-angle-right"></div>
				<div
					className={`bg-black items-center inline-block p-2 py-2 max-w-[250px] lg:max-w-[400px] mr-2 rounded-md `}>
					<p className="pr-8 mb-1 text-sm  text-white">{props.content}</p>
					<div className="flex justify-between items-right">
						{props.sent && (
							<p className="text-[10px] lg:text-xs text-right text-white font-light">
								{messageTime}
							</p>
						)}
						{props.loading ? (
							<Spinner height={12} width={12} />
						) : props.sent ? (
							<div className="block ml-auto"></div>
						) : (
							<div className="block ml-auto">
								<MessageErrorIcon height={12} width={12} />
							</div>
						)}
					</div>
				</div>
			</li>
		);
	}
	return (
		<li key={props.id} className="relative my-2">
			<div className="chat-angle-left"></div>
			<div
				className={`bg-black items-center inline-block p-2 py-2 max-w-[400px] ml-1 rounded-md `}>
				<p className="pr-8 mb-1 text-sm text-white">{props.content}</p>
				<div className="flex items-center justify-between">
					{props.sent && (
						<p className="text-[10px] lg:text-xs text-white font-light">
							{messageTime}
						</p>
					)}
				</div>
			</div>
		</li>
	);
}
