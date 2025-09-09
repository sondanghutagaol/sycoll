"use client";

import { SyntheticEvent, useState } from "react";
import Form from "next/form";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

import { Input } from "@/components/ui/input";

import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { createArperhatiankhusus } from "@/database/action";
import SubmitButton from "@/components/SubmitButton";

export default function ArPerhatianKhususInvoicesPage() {
  const [state, setState] = useState("ready");

  async function handleOnSubmit(event: SyntheticEvent) {
    if (state === "pending") {
      event.preventDefault();
      return;
    }
    setState("pending");
  }
  return (
    <div className="max-w-screen-2xl mx-auto w-full pb-10 -mt-24">
      <Card className="border-none drop-shadow-sm">
        <CardHeader className="gap-y-2 lg:flex-row lg:items-center lg:justify-between">
          <CardTitle className="text-xl line-clamp-1">Create Invoice</CardTitle>
        </CardHeader>
        <CardContent>
          <Form
            action={createArperhatiankhusus}
            onSubmit={handleOnSubmit}
            className="grid gap-4 max-w-xs"
          >
            <div>
              <Label
                htmlFor="customer"
                className="block font-semibold text-sm mb-2"
              >
                Customer
              </Label>
              <Input id="customer" name="customer" type="text" />
            </div>
            <div>
              <Label
                htmlFor="notapenjualan"
                className="block font-semibold text-sm mb-2"
              >
                Nota Penjualan
              </Label>
              <Input id="notapenjualan" name="notapenjualan" type="text" />
            </div>
            <div>
              <Label
                htmlFor="value"
                className="block font-semibold text-sm mb-2"
              >
                Value
              </Label>
              <Input id="value" name="value" type="text" />
            </div>
            <div>
              <Label
                htmlFor="description"
                className="block font-semibold text-sm mb-2"
              >
                Description
              </Label>
              <Textarea id="description" name="description"></Textarea>
            </div>
            <div>
              <SubmitButton />
            </div>
          </Form>
        </CardContent>
      </Card>
    </div>
  );
}
