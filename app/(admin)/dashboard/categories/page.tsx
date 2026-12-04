import type { Metadata } from "next";
import Link from "next/link";
import { Plus } from "lucide-react";
import { adminFetch, type AdminCategoryRow } from "@/lib/admin";
import PageHeader from "@/components/admin/PageHeader";
import CategoryRowActions from "@/components/admin/CategoryRowActions";
import { Button } from "@/components/admin/ui/button";
import { Card, CardContent } from "@/components/admin/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/admin/ui/table";

export const metadata: Metadata = { title: "Kategoriler" };

export default async function CategoriesPage() {
  const { categories } = await adminFetch<{ categories: AdminCategoryRow[] }>("/categories/admin");

  return (
    <>
      <PageHeader
        crumbs={[{ label: "Panel", href: "/dashboard" }, { label: "Kategoriler" }]}
        title="Kategoriler"
        description="Blog kategorileri ve 9 dildeki adları."
        actions={
          <Button asChild>
            <Link href="/dashboard/categories/new">
              <Plus />
              Yeni kategori
            </Link>
          </Button>
        }
      />
      <div className="p-6">
        <Card className="py-0">
          <CardContent className="px-0">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="pl-4">Kategori</TableHead>
                  <TableHead className="hidden md:table-cell">Diller</TableHead>
                  <TableHead>Yazı</TableHead>
                  <TableHead className="hidden sm:table-cell">Sıra</TableHead>
                  <TableHead className="w-12 pr-4" />
                </TableRow>
              </TableHeader>
              <TableBody>
                {categories.map((c) => (
                  <TableRow key={c.id}>
                    <TableCell className="pl-4">
                      <Link href={`/dashboard/categories/${c.id}`} className="font-medium hover:underline">
                        {c.name}
                      </Link>
                      <div className="text-xs text-muted-foreground">/{c.slug}</div>
                    </TableCell>
                    <TableCell className="hidden md:table-cell">
                      <span className="text-xs uppercase text-muted-foreground">{c.locales.join(" · ")}</span>
                    </TableCell>
                    <TableCell className="tabular-nums">{c.postCount}</TableCell>
                    <TableCell className="hidden tabular-nums sm:table-cell">{c.order}</TableCell>
                    <TableCell className="pr-4 text-right">
                      <CategoryRowActions id={c.id} name={c.name} postCount={c.postCount} />
                    </TableCell>
                  </TableRow>
                ))}
                {categories.length === 0 && (
                  <TableRow>
                    <TableCell colSpan={5} className="py-16 text-center text-muted-foreground">
                      Henüz kategori yok.
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </>
  );
}
