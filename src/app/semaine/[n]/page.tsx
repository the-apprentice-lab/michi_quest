import { WEEKS } from "@/data/weeks";
import WeekView from "./WeekView";

export const dynamicParams = false;
export function generateStaticParams() { return WEEKS.map((w) => ({ n: String(w.n) })); }
export default async function Page({ params }: { params: Promise<{ n: string }> }) {
  const { n } = await params;
  return <WeekView n={Number(n)} />;
}
