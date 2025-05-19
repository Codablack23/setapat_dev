import { BackHeader2 } from "@/app/(home)/components/shared/BackHeader";
import AdjustDesignExtra from "@/app/(home)/design-plan/one-off/order-details/components/AdjustDesignExtra";
import { Data } from "@/lib/interfaces";

interface EditResizeFormProps{
    currentResize:Data,
    setResizeFormOpen:(value:boolean)=>void,
    updateDesignExtra:(extra:Data)=>void
}

export default function EditResizeForm({currentResize,setResizeFormOpen,updateDesignExtra}:EditResizeFormProps){
    return (
        <section>
            <BackHeader2 title={"RESIZE PAGE SETUP"} />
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