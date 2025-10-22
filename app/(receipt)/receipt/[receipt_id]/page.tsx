interface ReceiptPageProps{
    params:Promise<{
        receipt_id:string
    }>
}

export default async function ReceiptPage(props:ReceiptPageProps){

    console.log({props})

    return (
        <></>
    )
}