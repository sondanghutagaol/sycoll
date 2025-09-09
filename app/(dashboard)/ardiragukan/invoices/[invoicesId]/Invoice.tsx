"use client";
import { Ardiragukantable } from "@/database/schema";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

import { ChevronDown, Download, Trash2 } from "lucide-react";
import React, { useEffect, useState } from "react";
import html2canvas from "html2canvas";
import jsPDF from "jspdf";
import { Button } from "@/components/ui/button";
import { deleteInvoiceArdiragukan } from "@/database/action";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

interface InvoiceProps {
  invoice: typeof Ardiragukantable.$inferSelect;
}

export default function InvoicePage({ invoice }: InvoiceProps) {
  const printRef = React.useRef(null);

  const handleDownloadPdf = async () => {
    const element = printRef.current;

    if (!element) {
      return;
    }
    const canvas = await html2canvas(element, {
      scale: 2,
    });
    const data = canvas.toDataURL("image/png");
    const pdf = new jsPDF({
      orientation: "portrait",
      unit: "px",
      format: "a4",
    });
    const imgProperties = pdf.getImageProperties(data);
    const pdfWidth = pdf.internal.pageSize.getWidth();

    const pdfHeight = (imgProperties.height * pdfWidth) / imgProperties.width;
    pdf.addImage(data, "PNG", 0, 0, pdfWidth, pdfHeight);
    pdf.save("untitle.pdf");
  };
  const [isClient, setIsClient] = useState(false);
  const [time, setTime] = useState("");

  useEffect(() => {
    setIsClient(true);
    setTime(new Date(invoice.createTs).toLocaleDateString());
  });

  const [isValue, setIsValue] = useState(false);
  const [nominal, setValue] = useState("");

  useEffect(() => {
    setIsValue(true);
    setValue(invoice.value.toLocaleString());
  });

  return (
    <div className="max-w-screen-2xl mx-auto w-full pb-10 -mt-24">
      <Card className="border-none drop-shadow-sm">
        <CardHeader className="gap-y-2 lg:flex-row lg:items-center lg:justify-between">
          <CardTitle className="text-xl line-clamp-1">
            <h1>Invoices {invoice.notapenjualan}</h1>
          </CardTitle>
          <CardTitle className="text-xl line-clamp-1">
            <Dialog>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button className="flex items-center gap-2" variant="outline">
                    Action
                    <ChevronDown className="w-4 h-auto" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent>
                  <DropdownMenuItem>
                    <DialogTrigger asChild>
                      <button className="flex items-center gap-2">
                        <Trash2 className="w-4 h-auto" />
                        Delete Invoice
                      </button>
                    </DialogTrigger>
                  </DropdownMenuItem>
                  <DropdownMenuItem>
                    <button
                      onClick={handleDownloadPdf}
                      className="flex items-center gap-2"
                    >
                      <Download className="w-4 h-4" />
                      DownLoad Invoice
                    </button>
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>

              <DialogContent className="bg-white">
                <DialogHeader className="gap-2">
                  <DialogTitle className="text-2xl">
                    Delete Invoice?
                  </DialogTitle>
                  <DialogDescription>
                    This action cannot be undone. This will permanently delete
                    your invoice and remove your data from our servers.
                  </DialogDescription>
                  <DialogFooter className="flex justify-center">
                    <form action={deleteInvoiceArdiragukan}>
                      <input type="hidden" name="id" value={invoice.id} />
                      <Button
                        variant="destructive"
                        className="flex items-center gap-2"
                      >
                        <Trash2 className="w-4 h-auto" />
                        Delete Invoice
                      </Button>
                    </form>
                  </DialogFooter>
                </DialogHeader>
              </DialogContent>
            </Dialog>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="min-h-screen bg-white p-8 flex flex-col items-center">
            <div
              ref={printRef}
              className="bg-white shadow-lg rounded-lg p-6 w-full max-w-2xl"
            >
              <div className="p-8 bg-white border border-gray-200">
                <div className="flex justify-between items-center mb-8">
                  <div>
                    <h1 className="text-3xl font-bold text-gray-800">
                      INVOICE
                    </h1>
                    <p className="text-sm text-gray-600">
                      Invoice : {invoice.notapenjualan}
                    </p>
                  </div>
                  <div className="text-right">
                    <h2 className="font-semibold">
                      Company Name : {invoice.customer}
                    </h2>
                    <p className="text-sm text-gray-600">
                      <br />
                    </p>
                  </div>
                </div>

                <div className="mb-8">
                  <h3 className="text-lg font-semibold mb-4">Bill To:</h3>
                  <p className="text-gray-700">
                    Client Name : {invoice.customer}
                    <br />
                    Client Address :
                    <br />
                    City, State ZIP :
                  </p>
                </div>

                <table className="w-full mb-8 border-collapse">
                  <thead>
                    <tr className="bg-gray-100">
                      <th className="border p-2 text-left">Tanggal</th>
                      <th className="border p-2 text-left">Description</th>
                      <th className="border p-2 text-right">Quantity</th>
                      <th className="border p-2 text-right">Unit Price</th>
                      <th className="border p-2 text-right">Total</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <th className="border p-2 text-left">{time}</th>
                      <td className="border p-2">{invoice.description}</td>
                      <td className="border p-2 text-right"></td>
                      <td className="border p-2 text-right"></td>
                      <td className="border p-2 text-right">Rp. {nominal}</td>
                    </tr>
                  </tbody>
                </table>
                <div className="flex justify-end">
                  <div className="w-64">
                    <div className="flex justify-between mb-2">
                      <span>Subtotal:</span>
                      <span>Rp. {nominal}</span>
                    </div>
                    <div className="flex justify-between mb-2">
                      <span>Tax (11%):</span>
                      <span></span>
                    </div>
                    <div className="flex justify-between font-bold text-lg">
                      <span>Total:</span>
                      <span>Rp. {nominal}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
