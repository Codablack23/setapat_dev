"use client";
import { BackHeader2 } from "@/app/(home)/components/shared/BackHeader";
import EditForm from "./components/EditForm";
import useEditForm from "@/hooks/useEditForm";
import Payment from "./components/PaymentPage";
import EditResizeForm from "./components/EditResizeForm";
import SuccessPage from "./components/SuccessPage";
import NotFoundErrorPage from "@/app/setapat-components/NotFoundError";
import { EditPageLoader } from "./components/Loader";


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
        loadingOrder,
        paymentOpen,
        closePayment,
        closeResizeForm,
        ...otherData
    } = useEditForm()


    if(loadingOrder) return <EditPageLoader/>;
    if (!order) return <NotFoundErrorPage/>;

    if(isSuccess){
        return <SuccessPage/>
    }

    if(paymentOpen){
        return (
            <Payment 
                revisions={otherData.revisions} 
                total={otherData.total} 
                order={order}
                closePaymentPage={closePayment}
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
            closeResizeForm={closeResizeForm}
            currentResize={currentResize}
            updateDesignExtra={updateDesignExtra}
            setResizeFormOpen={setResizeFormOpen}
           />
        );
    }

    return (
        <section className="max-w-[1126px] mx-auto px-4">
            <BackHeader2 title={"EDIT PAGE SETUP"} />
            <EditForm  order={order} {...otherData} />
        </section>
    );
}
