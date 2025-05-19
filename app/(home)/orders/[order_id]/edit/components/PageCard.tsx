// COMPONENT: Page Card

import { PageSetupDetailCard } from "@/app/(home)/components/PageSetupDetailCard";
import SetapatCheckBox from "@/app/(home)/components/SetapatCheckbox";
import { ResizeOptionCard } from "@/app/(home)/design-plan/one-off/order-details/components/SelectDesignExtra";
import { SetapatSelectDropdown } from "@/app/(home)/design-plan/one-off/order-details/components/SetapatSelectDropDown";
import PlusIcon from "@/app/icons/plus";
import { EDIT_FEE, DESIGN_EXTRAS_OPTIONS, } from "@/lib/constants";
import { OrderDetailData, PageSetUp, RevisionCountObject, Data } from "@/lib/interfaces";

interface Props {
    page: PageSetUp,
    order: OrderDetailData
    selectedPage: number[],
    revisions: RevisionCountObject,
    selectPage: (pageNumber: number) => void,
    increaseRevision: (pageNumber: string) => void,
    handleDeleteExtra: (id: number) => void,
    handleSelectResize: (extra: Data & { page: number }) => void,
    editExtras: Data[]
}
export default function PageCard({
    page,
    selectedPage,
    order, selectPage,
    revisions,
    editExtras,
    increaseRevision,
    handleSelectResize,
    handleDeleteExtra,
}: Props) {
    const pageStr = page.pageNumber.toString();
    const isSelected = selectedPage.includes(page.pageNumber);

    return (
        <div key={page.id}>
            <header className="flex gap-x-[11px] items-center px-4 text-lg text-white bg-black rounded-t-lg h-11">
                <p>PAGE {page.pageNumber}</p>
                <p className="ml-auto">Edit Page</p>
                <SetapatCheckBox
                    checked={isSelected}
                    onClick={() => selectPage(page.pageNumber)}
                    fillColor="#ffffff"
                    checkColor="#ffffff"
                />
            </header>
            <header className="h-11 text-setapat-black bg-[#F0F0F0] flex items-center px-4">
                <p className="text-lg">
                    {page.designType}{" "}
                    <span className="text-base font-light capitalize">
                        - {order.designPackage}
                    </span>
                </p>
                <p className="ml-auto text-lg font-black">
                    ₦{EDIT_FEE.toLocaleString()}
                </p>
            </header>
            <PageSetupDetailCard
                width={page.width}
                height={page.height}
                paperType={page.paperType}
                orientation={page.orientation}
                unit={page.unit}
                pages={page.pageNumber}
            />
            <div className="mt-[14px] gap-x-4 flex items-center px-4 border-t border-[#A8A8A8] py-[14px]">
                <p className="text-lg font-medium">Number of Revisions</p>
                <div className="h-[51px] border rounded-md px-[14px] border-setapat-black flex items-center justify-between text-lg max-w-[191px] flex-1">
                    <div className="flex-1">
                        <p>{revisions[pageStr]}</p>
                    </div>
                    <button
                        disabled={!isSelected}
                        onClick={() => increaseRevision(pageStr)}
                        className="ml-auto disabled:opacity-60 disabled:cursor-not-allowed"
                    >
                        <PlusIcon width={48} height={48} />
                    </button>
                </div>
            </div>
            <SetapatSelectDropdown
                disabled={!isSelected}
                value=""
                options={DESIGN_EXTRAS_OPTIONS.map((option) => ({
                    ...option,
                    render() {
                        return (
                            <div className="flex items-center justify-between">
                                <p className="font-normal lg:font-bold">{option.label}</p>
                                <p className="font-black text-right">
                                    ₦{option.price.toLocaleString()}
                                </p>
                            </div>
                        );
                    },
                }))}
                selectOption={(_, record) =>
                    handleSelectResize({ ...record, page: page.pageNumber })
                }
            />
            <div className="mt-[14px]">
                {editExtras
                    .filter((item) => item.page === page.pageNumber)
                    .map((extra) => (
                        <ResizeOptionCard
                            key={extra.id}
                            extra={extra}
                            handleDeleteExtra={() => handleDeleteExtra(extra.id)}
                        />
                    ))}
            </div>
        </div>
    );
};