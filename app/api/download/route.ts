import { NextResponse } from "next/server";

export async function GET(req: Request): Promise<NextResponse> {
  const { searchParams } = new URL(req.url);
  const imageUrl = searchParams.get("url");

  console.log(imageUrl)

  if (!imageUrl) {
    return NextResponse.json({ error: "Image URL is required" }, { status: 400 });
  }

  try {
    const response = await fetch(imageUrl, {
      method: "GET",
      headers: {
        "User-Agent": "Mozilla/5.0",
        "Accept": "image/*",
      },
    });

    console.log(response)

    if (!response.ok) {
      throw new Error("Failed to fetch image");
    }

    const arrayBuffer = await response.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);

    return new NextResponse(buffer, {
      status: 200,
      headers: {
        "Content-Type": "image/jpeg", // Adjust based on actual image type
        "Content-Disposition": 'attachment; filename="downloaded-image.jpg"',
      },
    });
  } catch (error) {

    console.log(error)

    console.error("Error downloading image:", error);
    return NextResponse.json({ error: "Image download failed" }, { status: 500 });
  }
}
