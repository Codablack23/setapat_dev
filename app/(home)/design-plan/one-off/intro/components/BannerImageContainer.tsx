import {Image} from "antd";

export default function BannerImageContainer(){
    return (
        <div className="hidden md:block">
            <div className="max-w-[300px]">
                <Image
                width={"100%"}
                height={"100%"}
                src="/images/intro.png"
                alt="intro image"
                preview={false}
                />
                <Image
                width={"100%"}
                height={"100%"}
                src="/images/intro-count.png"
                alt="intro image"
                preview={false}
                />
            </div>
        </div>
    )
}