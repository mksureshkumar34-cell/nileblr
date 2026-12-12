import ResourceAdminPage from "./ResourceAdminPage";
import { RESOURCE_CONFIGS } from "../_lib/resourceConfigs";

export function generateStaticParams() {
  if (process.env.STATIC_EXPORT !== "1") return [];
  return Object.keys(RESOURCE_CONFIGS).map((resource) => ({ resource }));
}

export default function Page() {
  return <ResourceAdminPage />;
}
