/** @format */

import Spinner from "@/app/(home)/components/Spinner";
import DownloadIcon from "@/app/icons/download";
import { ChatMessageProps, Data, FileInfo } from "@/lib/interfaces";
import {
  convertByte,
  getFormattedTimeStamp,
  sliceString,
} from "@/utils/helpers";
import { Image } from "antd";
import { ImageHolder } from "./ImageHolder";
import ThreeDotsHorizontalIcon from "@/app/icons/three-dots";
import useModal from "@/hooks/useModal";
import { MoreModal } from "@/app/setapat-components/MoreModal";
import { useContext, useMemo } from "react";
import { ChatContext } from "@/app/contexts/ChatContext";
import { AttachmentTypes } from "@/services/Chat";
import { AuthContext } from "@/app/contexts/AuthContext";
import BubbleTail from "@/app/icons/bubble-tail";

export default function AttachmentMessage(props: ChatMessageProps) {
  const { chats } = useContext(ChatContext);
  const { user } = useContext(AuthContext);
  const [moreOpen, openMore, closeMore] = useModal();

  const allAttachments = useMemo(() => {
    const messagesWithAttachment = chats.filter((chat) => {
      if (chat.attachments) return true;
    });
    return messagesWithAttachment.map((chat) => {
      const attachment = chat.attachments[0] ?? {};
      return {
        url: attachment.file_url,
        name: attachment.name,
        size: attachment.file_size,
        format: attachment.extension,
      } as FileInfo;
    });
  }, [chats]);

  if (!props.attachments) return null;

  const messageTime = getFormattedTimeStamp(props.created_at ?? "");
  const attachment = props.attachments[0];

  if (props.sender.id === user?.id) {
    return (
      <>
        {attachment && (
          <MoreModal
            isOpen={moreOpen}
            url={attachment.file_url}
            closeModal={closeMore}
          />
        )}
        <li
          key={props.id}
          className="relative flex justify-end my-2 pl-3 pr-[12px]"
        >
          <div className="absolute bottom-0 right-0">
            <BubbleTail />
          </div>
          <div
            className={`bg-black items-center inline-block p-2 lg:min-h-[115px]  w-full sm:max-w-[75%] lg:max-w-[350px] rounded-t-md rounded-l-md `}
          >
            <div className="relative flex gap-3 mr-1">
              <div className="lg:mt-1">
                <ImageHolder
                  next={() => {}}
                  prev={() => {}}
                  fileInfo={{
                    url: attachment.file_url,
                    name: attachment.name,
                    downloadUrl: attachment.file_url,
                    size: attachment.file_size,
                    format: attachment.extension,
                  }}
                  isPdf={
                    attachment.type == AttachmentTypes.DOCUMENT ||
                    attachment.extension === "pdf"
                  }
                  attachments={allAttachments}
                />
              </div>
              <div className="flex-[2]">
                <div className="ml-auto pt-[2px] text-white">
                  <div className="lg:hidden">
                    <p className=" text-xs uppercase">
                      {sliceString(attachment.name, 23)}
                    </p>
                  </div>
                  <div className="hidden lg:block">
                    <p className=" text-base uppercase font-normal ">
                      {sliceString(attachment.name, 15)}
                    </p>
                  </div>

                  <div className="flex items-center gap-3 lg:gap-5">
                    <p className="text-xs leading-6 lg:text-sm font-light">
                      {convertByte(attachment.file_size)}
                    </p>

                    <p className="text-xs leading-6 uppercase lg:text-sm font-light">
                      {attachment.extension}
                    </p>
                  </div>
                </div>
                <div className="flex items-center justify-end pt-6 lg:mt-2">
                  {props.loading ? (
                    <Spinner height={12} width={12} />
                  ) : (
                    props.sent && (
                      <div className="absolute w-full bottom-0 h-6 lg:h-3">
                        <div className="flex w-full px-0 items-end justify-end">
                          <p className="text-[10px] lg:text-xs text-white font-light lg:font-light">
                            {messageTime}
                          </p>
                        </div>
                      </div>
                    )
                  )}
                </div>
              </div>
              <div className="absolute right-[8px] top-[6px] lg:top-[10px]">
                <button onClick={openMore}>
                  <ThreeDotsHorizontalIcon
                    className="rotate-90 md:hidden"
                    width={13}
                    height={13}
                    fillColor="white"
                  />
                  <ThreeDotsHorizontalIcon
                    className="hidden rotate-90 md:inline-block"
                    width={20}
                    fillColor="white"
                  />
                </button>
              </div>
            </div>
            {props.content && (
              <div className="">
                <p className="text-white font-light text-xs lg:text-sm leading-[14px] lg:leading-[18px] my-[7px]">
                  {props.content}
                </p>
              </div>
            )}
          </div>
        </li>
      </>
    );
  }

  return (
    <>
      {attachment && (
        <MoreModal
          isOpen={moreOpen}
          url={attachment.file_url}
          closeModal={closeMore}
        />
      )}
      <li key={props.id} className="relative my-4">
        <div className="absolute bottom-0 -rotate-90 left-0">
          <BubbleTail />
        </div>
        <div
          className={`bg-black relative items-center lg:inline-block p-2 py-2 lg:min-w-[300px] lg:min-h-[115px] ml-3 rounded-t-md rounded-br-md`}
        >
          <div className="flex gap-5">
            <div className="lg:mt-1">
              <div className="flex items-center justify-center w-[90px] h-[90px]">
                <ImageHolder
                  next={() => {}}
                  prev={() => {}}
                  fileInfo={{
                    url: attachment.file_url,
                    name: attachment.name,
                    downloadUrl: attachment.file_url,
                    size: attachment.file_size,
                    format: attachment.extension,
                  }}
                  isPdf={
                    attachment.type == AttachmentTypes.DOCUMENT ||
                    attachment.extension === "pdf"
                  }
                  attachments={allAttachments}
                />
              </div>
            </div>
            <div className="flex-[2]">
              <div className=" text-white">
                <p className="lg:hidden text-xs">
                  {sliceString(attachment?.name, 23)}
                </p>
                <p className="hidden text-base font-normal lg:block">
                  {sliceString(attachment?.name, 15)}
                </p>
                <div className="flex items-center gap-3 lg:gap-5">
                  <p className="text-xs leading-6 lg:text-sm font-light">
                    {convertByte(attachment.file_size)}
                  </p>

                  <p className="text-xs leading-6 uppercase lg:text-sm font-light">
                    {attachment.extension}
                  </p>
                </div>
              </div>
              <div className="flex items-center justify-end pt-6 lg:pt-2 lg:mt-0">
                {props.loading ? (
                  <Spinner height={12} width={12} />
                ) : (
                  props.sent && (
                    <div className="absolute w-full bottom-0 h-6">
                      <div className="flex w-full px-0 items-end justify-end">
                        <p className="text-[10px] lg:text-xs text-white font-light lg:font-light">
                          {messageTime}
                        </p>
                      </div>
                    </div>
                  )
                )}
              </div>
            </div>
          </div>
          <div className="absolute right-4 top-2">
            <button onClick={openMore}>
              <ThreeDotsHorizontalIcon
                className="rotate-90 md:hidden"
                width={13}
                height={13}
                fillColor="white"
              />
              <ThreeDotsHorizontalIcon
                className="hidden rotate-90 md:inline-block"
                width={20}
                height={20}
                fillColor="white"
              />
            </button>
          </div>
          <p className="text-white font-light text-xs leading-[14px] my-[7px]">
            {props.content}
          </p>
        </div>
      </li>
    </>
  );
}
