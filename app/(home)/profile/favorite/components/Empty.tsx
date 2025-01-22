import { Image } from "antd";

export default function Empty (){
    return (
        <div className="max-w-md mx-auto text-center">
            <div className="h-[300px]">
                <Image
                height={"100%"}
                width={"100%"}
                className="object-contain"
                preview={false}
                alt="empty-image"
                src="/images/image-holder.png"
                />
            </div>
            <p className="text-4xl my-8 text-inactive font-light">No Favourites Added</p>
        </div>
    )
}