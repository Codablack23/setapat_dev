/* eslint-disable @next/next/no-img-element */
interface ReceiptPageProps {
    params: Promise<{
        receipt_id: string
    }>
}

export default async function ReceiptPage(props: ReceiptPageProps) {

    console.log({ props })

    return (
        <main className="max-w-[500px] leading-6 text-xs my-[100px] mx-auto">
            <header className="flex my-[14px] items-center justify-between">
                <p className="font-black">Design Order Receipt</p>
                <img className="max-w-[88px]" src="/setapat-logo-light.svg" alt="" />
            </header>
            <header className="bg-black text-white rounded-t-[14px] text-xs h-[24px] px-[14px] flex items-center justify-between">
                <p>ONE OFF PLAN</p>
                <p>12 June 2022 | 09:45am</p>
            </header>
            <section className="mt-[7px]">
                <div className="px-[14px] pb-[9px] border-b border-[#E3E3E3]">
                    <div className="flex items-center justify-between">
                        <p className="font-bold">Order Number </p>
                        <p className="text-[10px]">SAOPBS1707230001</p>
                    </div>
                    <div className="flex items-center justify-between">
                        <p className="font-bold">Design Type/Package:</p>
                        <p className="text-[10px]">Flyer Design /Basic</p>
                    </div>
                </div>
                <div className="px-[14px] pb-[9px] border-b border-[#E3E3E3]">
                    <div className="flex items-center justify-between">
                        <p className="">Order Number </p>
                        <p className="text-[10px]">SAOPBS1707230001</p>
                    </div>
                    <div className="flex items-center justify-between">
                        <p className="">Design Type/Package:</p>
                        <p className="text-[10px]">Flyer Design /Basic</p>
                    </div>
                </div>
                <ul>
                    <li className="flex px-[14px] h-6 border-b border-[#E3E3E3] items-center justify-between">
                        <p className="">1.Flyer (Basic)</p>
                        <p className="font-black">N5,000</p>
                    </li> 
                    <li className="flex px-[14px] h-6 bg-[#E3E3E3] items-center justify-between">
                        <p className="">Total</p>
                        <p className="font-black">N5,000</p>
                    </li>
                </ul>
                <div className="bg-[#FFCC00] mt-[7px] min-h-[94px] rounded-b-[14px] px-[14px]">
                    <p className="font-bold leading-6">Disclaimer:</p>
                    <p className="leading-3 text-[10px]">This is a reminder that any design order you place with us are subject to our terms of service, please do read our terms of service for more information. If you have any questions or concerns about your order, please contact us immediately. Thank you for choosing our design services.</p>
                </div>
            </section>
        </main>
    )
}