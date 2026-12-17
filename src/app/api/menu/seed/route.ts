import { NextRequest, NextResponse } from "next/server";
import { seedFirestoreMenu } from "@/lib/firestore";

export const dynamic = "force-dynamic";

export async function POST(request: NextRequest) {
  const configuredToken = process.env.ADMIN_SEED_TOKEN;
  if (!configuredToken) {
    return NextResponse.json(
      {
        error:
          "Güvenlik nedeniyle ADMIN_SEED_TOKEN ortam değişkeni tanımlanmadan seed işlemi çalıştırılamaz.",
      },
      { status: 403 }
    );
  }

  const authHeader = request.headers.get("authorization");
  const providedToken = authHeader?.replace(/^Bearer\s+/i, "").trim();

  if (providedToken !== configuredToken) {
    return NextResponse.json(
      { error: "Yetkisiz istek: Geçersiz ADMIN_SEED_TOKEN." },
      { status: 401 }
    );
  }

  try {
    const result = await seedFirestoreMenu();
    return NextResponse.json(
      {
        status: "seeded",
        message:
          "Conqueror Restaurant başlangıç menüsü Google Cloud Firestore veritabanına başarıyla aktarıldı.",
        ...result,
      },
      { status: 200 }
    );
  } catch (error) {
    return NextResponse.json(
      {
        error: "Firestore veri yükleme hatası.",
        details: error instanceof Error ? error.message : "Bilinmeyen hata",
      },
      { status: 500 }
    );
  }
}
