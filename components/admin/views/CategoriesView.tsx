"use client";

import Link from "next/link";
import { useEffect, useMemo } from "react";
import { Plus } from "lucide-react";
import { useAppDispatch, useAppSelector } from "@/lib/store/hooks";
import { categoriesSelectors, fetchCategories, selectCategoriesState } from "@/lib/store/slices/categoriesSlice";
import PageHeader from "@/components/admin/PageHeader";
import CategoryRowActions from "@/components/admin/CategoryRowActions";
import { ErrorBlock, LoadingBlock } from "@/components/admin/AsyncState";
import { Button } from "@/components/admin/ui/button";
import { Card, CardContent } from "@/components/admin/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/admin/ui/table";

export default function CategoriesView() {
  const dispatch = useAppDispatch();
  const state = useAppSelector(selectCategoriesState);
  const categories = useMemo(() => categoriesSelectors.selectAll(state), [state]);

  // Loads once; reloads only after a save/delete invalidated the list
  useEffect(() => {
    dispatch(fetchCategories());
  }, [dispatch, state.status]);

  return (
    <>
      <PageHeader
        crumbs={[{ label: "Panel", href: "/dashboard" }, { label: "Kategoriler" }]}
        title="Kategoriler"
        description="Blog kategorileri ve tüm dillerdeki adları."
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
        {state.status === "failed" ? (
          <ErrorBlock message={state.error ?? "Kategoriler alınamadı."} onRetry={() => dispatch(fetchCategories())} />
        ) : state.status !== "succeeded" && categories.length === 0 ? (
          <LoadingBlock rows={4} />
        ) : (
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
        )}
      </div>
    </>
  );
}
