"use client";

import { useEffect } from "react";

interface BlogFetchDebugProps {
  status: "success" | "failed";
  count?: number;
}

export default function BlogFetchDebug({
  status,
  count,
}: BlogFetchDebugProps) {
  useEffect(() => {
    if (process.env.NODE_ENV !== "development") {
      return;
    }

    console.log("[Hirakada Blog Listing]", {
      source: "browser_devtools",
      schema: "blog",
      table: "posts",
      stage: "server_fetch_result",
      status,
      ...(count === undefined ? {} : { count }),
    });
  }, [count, status]);

  return null;
}
