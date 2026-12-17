import MenuExperience from "@/components/MenuExperience";
import { getRestaurantMenuPayload } from "@/lib/firestore";

export const dynamic = "force-dynamic";

interface HomePageProps {
  searchParams: Promise<{ masa?: string; table?: string }>;
}

export default async function HomePage({ searchParams }: HomePageProps) {
  const [payload, params] = await Promise.all([
    getRestaurantMenuPayload(),
    searchParams,
  ]);

  const tableNumber = params.masa || params.table;

  return <MenuExperience payload={payload} tableNumber={tableNumber} />;
}
