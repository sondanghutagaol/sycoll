import { db } from "@/database/drizzle";
import { Arkuranglancartable } from "@/database/schema";

import { eq } from "drizzle-orm";
import { notFound } from "next/navigation";

import React from "react";
import InvoicePage from "./Invoice";

export default async function InvoiceKurangLancarPage({
  params,
}: {
  params: { invoicesId: string };
}) {
  const invoicesId = parseInt(params.invoicesId);
  const [result] = await db
    .select()
    .from(Arkuranglancartable)
    .where(eq(Arkuranglancartable.id, invoicesId))
    .limit(1);

  if (!result) {
    notFound();
  }

  // console.log("result", result);

  return <InvoicePage invoice={result} />;
}
