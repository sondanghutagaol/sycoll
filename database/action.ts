"use server";

import { redirect } from "next/navigation";
import { db } from "./drizzle";
import {
  Ardiragukantable,
  Arkhusustable,
  Arkuranglancartable,
  Arlancartable,
  Armacet,
} from "./schema";
import { eq } from "drizzle-orm";

export async function createAction(formData: FormData) {
  const value = Math.floor(
    Number.parseFloat(String(formData.get("value"))) * 1
  );
  const description = formData.get("description") as string;
  const notapenjualan = formData.get("notapenjualan") as string;
  const customer = formData.get("customer") as string;

  const results = await db
    .insert(Arlancartable)
    .values({
      customer,
      notapenjualan,
      value,
      description,
    })
    .returning({
      id: Arlancartable.id,
    });

  redirect(`/arlancar/invoices/${results[0].id}`);
}
export async function deleteInvoiceAction(formData: FormData) {
  const id = formData.get("id") as string;

  const results = await db
    .delete(Arlancartable)

    .where(eq(Arlancartable.id, parseInt(id)));

  redirect("/arlancar");
}

export async function createArperhatiankhusus(formData: FormData) {
  const value = Math.floor(
    Number.parseFloat(String(formData.get("value"))) * 1
  );
  const description = formData.get("description") as string;
  const notapenjualan = formData.get("notapenjualan") as string;
  const customer = formData.get("customer") as string;

  const results = await db
    .insert(Arkhusustable)
    .values({
      customer,
      notapenjualan,
      value,
      description,
    })
    .returning({
      id: Arkhusustable.id,
    });

  redirect(`/arperhatiankhusus/invoices/${results[0].id}`);
}

export async function deleteInvoiceArkhusus(formData: FormData) {
  const id = formData.get("id") as string;

  const results = await db
    .delete(Arkhusustable)

    .where(eq(Arkhusustable.id, parseInt(id)));

  redirect("/arperhatiankhusus");
}

export async function createArkuranglancar(formData: FormData) {
  const value = Math.floor(
    Number.parseFloat(String(formData.get("value"))) * 1
  );
  const description = formData.get("description") as string;
  const notapenjualan = formData.get("notapenjualan") as string;
  const customer = formData.get("customer") as string;

  const results = await db
    .insert(Arkuranglancartable)
    .values({
      customer,
      notapenjualan,
      value,
      description,
    })
    .returning({
      id: Arkuranglancartable.id,
    });

  redirect(`/arkuranglancar/invoices/${results[0].id}`);
}

export async function deleteInvoiceArkuranglancar(formData: FormData) {
  const id = formData.get("id") as string;

  const results = await db
    .delete(Arkuranglancartable)

    .where(eq(Arkuranglancartable.id, parseInt(id)));

  redirect("/arkuranglancar");
}

export async function createArdiragukan(formData: FormData) {
  const value = Math.floor(
    Number.parseFloat(String(formData.get("value"))) * 1
  );
  const description = formData.get("description") as string;
  const notapenjualan = formData.get("notapenjualan") as string;
  const customer = formData.get("customer") as string;

  const results = await db
    .insert(Ardiragukantable)
    .values({
      customer,
      notapenjualan,
      value,
      description,
    })
    .returning({
      id: Ardiragukantable.id,
    });

  redirect(`/ardiragukan/invoices/${results[0].id}`);
}

export async function deleteInvoiceArdiragukan(formData: FormData) {
  const id = formData.get("id") as string;

  const results = await db
    .delete(Ardiragukantable)

    .where(eq(Ardiragukantable.id, parseInt(id)));

  redirect("/ardiragukan");
}

export async function createArMacet(formData: FormData) {
  const value = Math.floor(
    Number.parseFloat(String(formData.get("value"))) * 1
  );
  const description = formData.get("description") as string;
  const notapenjualan = formData.get("notapenjualan") as string;
  const customer = formData.get("customer") as string;

  const results = await db
    .insert(Armacet)
    .values({
      customer,
      notapenjualan,
      value,
      description,
    })
    .returning({
      id: Armacet.id,
    });

  redirect(`/armacet/invoices/${results[0].id}`);
}

export async function deleteInvoiceArmacet(formData: FormData) {
  const id = formData.get("id") as string;

  const results = await db
    .delete(Armacet)

    .where(eq(Armacet.id, parseInt(id)));

  redirect("/armacet");
}
