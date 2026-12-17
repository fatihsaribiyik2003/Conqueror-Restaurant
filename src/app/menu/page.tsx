import MenuExperience from "@/components/MenuExperience";
import { getRestaurantMenuPayload } from "@/lib/firestore";

export const dynamic = "force-dynamic";

interface MenuPageProps {
  searchParams: Promise<{ masa?: string; table?: string }>;
}

export default async function MenuPage({ searchParams }: MenuPageProps) {
  const [payload, params] = await Promise.all([
    getRestaurantMenuPayload(),
    searchParams,
  ]);

  const tableNumber = params.masa || params.table || "12";

  return <MenuExperience payload={payload} tableNumber={tableNumber} />;
}
