import PageEditor from "./PageEditor";
import { getPages } from "@/lib/api";

export async function generateStaticParams() {
  if (process.env.STATIC_EXPORT !== "1") return [];
  const pages = (await getPages()) || [];
  const ids: string[] = pages.map((p: any) => String(p?._id || "")).filter(Boolean);
  return [{ id: "new" }, ...ids.map((id: string) => ({ id }))];
}

export default function Page() {
  return <PageEditor />;
}
