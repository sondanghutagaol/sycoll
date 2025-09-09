import Link from "next/link";
import { ChevronLeft, ChevronRight, Plus } from "lucide-react";
import { db } from "@/database/drizzle";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Arkhusustable } from "@/database/schema";
import { count } from "drizzle-orm";

const INVOICES_PER_PAGE = 8;

export default async function ArPerhatianKhususPage({
  searchParams,
}: {
  searchParams: { page: string | undefined };
}) {
  const currentPage = searchParams?.page ? parseInt(searchParams.page) : 1;

  const offset = INVOICES_PER_PAGE * (currentPage - 1);

  const results = await db
    .select()
    .from(Arkhusustable)
    .limit(INVOICES_PER_PAGE)
    .offset(offset);

  const [{ count: invoicesCount }] = await db
    .select({ count: count() })
    .from(Arkhusustable);

  return (
    <div className="max-w-screen-2xl mx-auto w-full pb-10 -mt-24">
      <Card className="border-none drop-shadow-sm">
        <CardHeader className="gap-y-2 lg:flex-row lg:items-center lg:justify-between">
          <CardTitle className="text-xl line-clamp-1">
            AR Perhatian Khusus Page -16 sd 22 setelah TOP-
          </CardTitle>
          <Button size="sm" asChild>
            <Link href="/arperhatiankhusus/invoices/new">
              <Plus className="size-4 mr-2" />
              Add New AR
            </Link>
          </Button>
        </CardHeader>
        <CardContent>
          <Table>
            <TableCaption></TableCaption>
            <TableHeader>
              <TableRow>
                <TableHead className="w-[100px] p-4">Tanggal</TableHead>
                <TableHead className="p-4">Nota Penjualan</TableHead>
                <TableHead className="text-left p-4">Customer</TableHead>
                <TableHead className="text-left p-4">Nilai</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {results.map((result) => {
                return (
                  <TableRow key={result.id}>
                    <TableCell className="font-medium text-left p-0">
                      <Link
                        href={`/arperhatiankhusus/invoices/${result.id}`}
                        className="block font-semibold p-4"
                      >
                        {new Date(result.createTs).toLocaleDateString()}
                      </Link>
                    </TableCell>
                    <TableCell className="text-left p-0">
                      <Link
                        href={`/arperhatiankhusus/invoices/${result.id}`}
                        className="block font-semibold p-4"
                      >
                        {result.notapenjualan}
                      </Link>
                    </TableCell>
                    <TableCell className="text-left p-0">
                      <Link
                        href={`/arperhatiankhusus/invoices/${result.id}`}
                        className="block font-semibold p-4"
                      >
                        {result.customer}
                      </Link>
                    </TableCell>
                    <TableCell className="text-left p-0">
                      <Link
                        href={`/arperhatiankhusus/invoices/${result.id}`}
                        className="block font-semibold p-4"
                      >
                        Rp. {result.value.toLocaleString()}
                      </Link>
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
          <ul className="flex justify-between items-center text-sm mt-8">
            <li>
              {currentPage > 1 && (
                <Link
                  href={{
                    pathname: "/arperhatiankhusus",
                    query: {
                      page: currentPage - 1,
                    },
                  }}
                >
                  <span className="flex items-center gap-1">
                    <ChevronLeft className="w-5 h-5" /> Prev
                  </span>
                </Link>
              )}
              {currentPage <= 1 && (
                <span className=" text-zinc-400 flex items-center gap-1">
                  <ChevronLeft className="w-5 h-5" /> Prev
                </span>
              )}
            </li>

            {typeof invoicesCount === "number" && (
              <li className="flex-grow flex justify-center">
                <ul className="flex items-center gap-3">
                  {[
                    ...new Array(Math.ceil(invoicesCount / INVOICES_PER_PAGE)),
                  ].map((_, index) => {
                    const page = index + 1;

                    return (
                      <li key={page}>
                        <Button
                          variant={page === currentPage ? "default" : "outline"}
                          asChild
                          size="sm"
                          className="h-auto px-2.5 py-1"
                        >
                          <Link
                            href={{
                              pathname: "/arperhatiankhusus",
                              query: {
                                page,
                              },
                            }}
                          >
                            {page}
                          </Link>
                        </Button>
                      </li>
                    );
                  })}
                </ul>
              </li>
            )}

            <li>
              {currentPage < Math.ceil(invoicesCount / INVOICES_PER_PAGE) && (
                <Link
                  href={{
                    pathname: "/arperhatiankhusus",
                    query: {
                      page: currentPage + 1,
                    },
                  }}
                >
                  <span className="flex items-center gap-1">
                    Next <ChevronRight className="w-5 h-5" />
                  </span>
                </Link>
              )}
              {currentPage >= Math.ceil(invoicesCount / INVOICES_PER_PAGE) && (
                <span className=" text-zinc-400 flex items-center gap-1">
                  Next <ChevronRight className="w-5 h-5" />
                </span>
              )}
            </li>
          </ul>
        </CardContent>
      </Card>
    </div>
  );
}
