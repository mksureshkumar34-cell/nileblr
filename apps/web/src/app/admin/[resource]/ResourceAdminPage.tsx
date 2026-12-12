"use client";

import { useParams } from "next/navigation";
import { getResourceConfig } from "../_lib/resourceConfigs";
import ResourceAdmin from "../_components/ResourceAdmin";

export default function ResourceAdminPage() {
  const params = useParams<{ resource: string }>();
  const config = getResourceConfig(params.resource);

  if (!config) {
    return <div className="admin-empty">Unknown section.</div>;
  }

  return <ResourceAdmin config={config} />;
}
