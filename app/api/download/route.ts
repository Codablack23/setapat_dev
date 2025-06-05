import { NextResponse } from "next/server";

export async function GET(req: Request): Promise<NextResponse> {
  const { searchParams } = new URL(req.url);
  const fileUrl = searchParams.get("url");

  if (!fileUrl) {
    return NextResponse.json({ error: "File URL is required" }, { status: 400 });
  }

  try {
    const response = await fetch(fileUrl, {
      method: "GET",
      headers: {
        "User-Agent": "Mozilla/5.0",
        "Accept": "*/*",
      },
    });

    if (!response.ok) {
      throw new Error("Failed to fetch file");
    }

    const contentType = response.headers.get("content-type") || "application/octet-stream";

    const arrayBuffer = await response.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);

    // Attempt to extract file extension from content-type
    const extensionMatch = contentType.match(/\/([a-zA-Z0-9]+)/);
    const fileExtension = extensionMatch ? extensionMatch[1] : "bin";

    // Attempt to use filename from the URL
    const urlPath = new URL(fileUrl).pathname;
    const fallbackName = `downloaded-file.${fileExtension}`;
    const fileName = urlPath.split("/").pop()?.split("?")[0] || fallbackName;

    return new NextResponse(buffer, {
      status: 200,
      headers: {
        "Content-Type": contentType,
        "Content-Disposition": `attachment; filename="${fileName}"`,
      },
    });
  } catch (error) {
    console.error("Error downloading file:", error);
    return NextResponse.json(
      { error: (error as Error).message ?? "File download failed" },
      { status: 500 }
    );
  }
}
