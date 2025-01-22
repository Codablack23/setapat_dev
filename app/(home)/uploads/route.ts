import imageToBase64 from  "image-to-base64"
import { NextRequest, NextResponse } from "next/server";

export async function POST(request:NextRequest){

    const body = await request.json()

    const data = await imageToBase64(body.url)

    return NextResponse.json({
        ...body,
        fileURL:"data:audio/mpeg;base64",
    })
}