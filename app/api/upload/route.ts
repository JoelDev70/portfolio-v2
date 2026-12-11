import { NextResponse } from "next/server";
import { v2 as cloudinary } from "cloudinary";

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

export async function POST(request: Request) {
  try {
    const data = await request.formData();
    const file: File | null = data.get("file") as unknown as File;

    if (!file) {
      return NextResponse.json({ error: "Aucun fichier fourni" }, { status: 400 });
    }

    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);

    // Envoi direct du buffer vers Cloudinary
    const uploadResult: any = await new Promise((resolve, reject) => {
      cloudinary.uploader
        .upload_stream(
          {
            folder: "portfolio_uploads",
          },
          (error, result) => {
            if (error) reject(error);
            else resolve(result);
          }
        )
        .end(buffer);
    });

    // Renvoie l'URL HTTPS permanente de Cloudinary à votre frontend
    return NextResponse.json({ url: uploadResult.secure_url });
  } catch (error) {
    console.error("Erreur upload Cloudinary :", error);
    return NextResponse.json({ error: "Erreur lors de l'upload" }, { status: 500 });
  }
}







// import { NextResponse } from "next/server";
// import { writeFile } from "fs/promises";
// import path from "path";

// export async function POST(request: Request) {
//   try {
//     const data = await request.formData();
//     const file: File | null = data.get("file") as unknown as File;

//     if (!file) {
//       return NextResponse.json({ error: "Aucun fichier fourni" }, { status: 400 });
//     }

//     const bytes = await file.arrayBuffer();
//     const buffer = Buffer.from(bytes);

//     // On crée un nom de fichier unique pour éviter les écrasements
//     const filename = `${Date.now()}-${file.name.replace(/\s+/g, '-')}`;
//     const filepath = path.join(process.cwd(), "public/uploads", filename);

//     await writeFile(filepath, buffer);

//     return NextResponse.json({ url: `/uploads/${filename}` });
//   } catch (error) {
//     return NextResponse.json({ error: "Erreur lors de l'upload" }, { status: 500 });
//   }
// }