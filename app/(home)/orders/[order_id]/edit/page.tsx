"use client";
import { BackHeader2 } from "@/app/(home)/components/shared/BackHeader";
import EditForm from "./components/EditForm";
import useEditForm from "@/hooks/useEditForm";
import Payment from "./components/PaymentPage";
import EditResizeForm from "./components/EditResizeForm";
import SuccessPage from "./components/SuccessPage";


export default function EditPage() {

    const {
        order,
        resizeFormOpen,
        submitting,
        handleSubmit,
        currentResize,
        updateDesignExtra,
        setResizeFormOpen,
        isSuccess,
        paymentOpen,
        ...otherData
    } = useEditForm()

    if (!order) return null;

    if(isSuccess){
        return <SuccessPage/>
    }

    if(paymentOpen){
        return (
            <Payment 
                revisions={otherData.revisions} 
                total={otherData.total} 
                order={order}
                submitting={submitting}
                handleSubmit={handleSubmit}
                editExtras={otherData.editExtras} 
                selectedPage={otherData.selectedPage}            
            />
        )
    }

    // FORM MODE: Resize form open
    if (resizeFormOpen && currentResize) {
        return (
           <EditResizeForm
            currentResize={currentResize}
            updateDesignExtra={updateDesignExtra}
            setResizeFormOpen={setResizeFormOpen}
           />
        );
    }

    return (
        <section>
            <BackHeader2 title={"EDIT PAGE SETUP"} />
            <EditForm order={order} {...otherData} />
        </section>
    );
}
