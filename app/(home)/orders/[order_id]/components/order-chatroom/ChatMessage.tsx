/** @format */

import Spinner from "@/app/(home)/components/Spinner";
import { AuthContext } from "@/app/contexts/AuthContext";
import BubbleTail, { BubbleTailLeft } from "@/app/icons/bubble-tail";
import MessageErrorIcon from "@/app/icons/error";
import { ChatMessageProps } from "@/lib/interfaces";
import { getFormattedTimeStamp } from "@/utils/helpers";
import { useContext } from "react";

export default function ChatMessage(props: ChatMessageProps) {
  const { user } = useContext(AuthContext);
  const messageTime = getFormattedTimeStamp(props.created_at ?? "");

  if (props.sender.id === user?.id) {
    return (
      <li key={props.id} className="relative flex justify-end my-2 pr-[12px]">
        <div className="absolute bottom-0 right-0">
          <BubbleTail />
        </div>
        <div
          className={`bg-black items-center inline-block p-2 py-2 max-w-[250px] lg:max-w-[400px] rounded-t-lg rounded-l-lg `}
        >
          <pre className="font-roboto text-xs lg:text-base text-white">
            {props.content?.trim()}
          </pre>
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
    <div className="relative pl-2 pr-2">
      <div className="absolute left-0 bottom-0">
        <BubbleTailLeft />
      </div>
      <div className="bg-black p-2  text-sm text-white rounded-t-lg rounded-br-lg inline-block lg:max-w-[400px]">
        <pre className="font-roboto text-xs lg:text-base">
          {props.content?.trim()}
        </pre>
        {props.sent && (
          <p className="text-[10px] pt-0.5 lg:text-xs text-white font-light">
            {messageTime}
          </p>
        )}
      </div>
    </div>
  );
}
