import { Skeleton } from "antd";

export default function Loader(){
    return(
        <div className="max-w-xl mx-auto">
            <Skeleton active avatar paragraph={{ rows: 8 }} />
        </div>
    )
}