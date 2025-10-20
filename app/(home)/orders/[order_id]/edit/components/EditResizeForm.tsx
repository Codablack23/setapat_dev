import { BackHeader2 } from "@/app/(home)/components/shared/BackHeader";
import AdjustDesignExtra from "@/app/(home)/design-plan/one-off/order-details/components/AdjustDesignExtra";
import { Data, ResizeExtra, ResizeExtraItem } from "@/lib/interfaces";

interface EditResizeFormProps{
    currentResize:ResizeExtraItem,
    closeResizeForm:()=>void,
    setResizeFormOpen:(value:boolean)=>void,
    updateDesignExtra:(extra:ResizeExtraItem)=>void
}

export default function EditResizeForm({
    currentResize,
    setResizeFormOpen,
    updateDesignExtra,
    closeResizeForm
}:EditResizeFormProps){
    return (
        <section className="max-w-[1126px] mx-auto px-4">
            <BackHeader2 action={closeResizeForm} title={"RESIZE PAGE SETUP"} />
            <div className="max-w-[616px] flex flex-col gap-y-10 mx-auto">
                <AdjustDesignExtra
                    closeModal={() => setResizeFormOpen(false)}
                    designExtra={currentResize}
                    updateDesignExtra={updateDesignExtra}
                    next={() => setResizeFormOpen(false)}
                />
            </div>
        </section>
    )
}