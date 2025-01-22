import { Size } from "@/app/constants";
import { DesignClass, AdjustSizeParameters, DesignPackage, OneOffOrderContextObject } from "./interface";
import { NewOrderPageSetUp, PageSetupUpdateData } from "@/lib/interfaces";

export const defaultValue:OneOffOrderContextObject= {
    handleSelectDesignType: (type: string) => { },
    handleSetQuickDelivery: () => { },
    handleSelectPackage: (designPackage: DesignPackage) => () => { },
    submit: async () => { },
    newOrder: {
        amount: 0,
        designPackage: "basic",
        designType: "",
        class: "A",
        deliveryTime: 0,
        confidential: false,
        quickDelivery: false
    },
    pageSetup: [{
        height: "",
        designType: "",
        orientation: "portrait",
        paperType: "",
        unit: "px",
        width: ""
    }],
    packageDetails: {
        revisions: 0,
        printReady: "",
        format: [],
        quality: "Good",
        exportResolution: ""
    },
    addPage: function (data: NewOrderPageSetUp): void {
        throw new Error("Function not implemented.");
    },
    removePage: function (id: string | number): void {
        throw new Error("Function not implemented.");
    },
    updateCurrentPage: function (id: string | number, data: PageSetupUpdateData): void {
        throw new Error("Function not implemented.");
    },
    updateOrder: function <T>(key: string, value: T): void {
        throw new Error("Function not implemented.");
    },
    addPages: function (data: NewOrderPageSetUp[]): void {
        throw new Error("Function not implemented.");
    },
    showPageErr: false,
    setShowPageErr: function (value: boolean): void {
        throw new Error("Function not implemented.");
    }
}