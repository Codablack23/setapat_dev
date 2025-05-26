import { Skeleton } from "antd";

function LoaderItem() {
    return (
        <div className="my-8">
            <Skeleton.Button block active />
            <div className="my-2">
                <Skeleton active paragraph={{ rows: 2 }} />
            </div>
            <div className="max-w-[150px]">
                <Skeleton.Button block active />
            </div>
        </div>
    )
}

export function EditPageLoader() {
    return (
        <div className="max-w-[630px] py-10 px-4 mx-auto h-screen">
            <LoaderItem/>
            <LoaderItem/>
            <LoaderItem/>
        </div>
    )
}