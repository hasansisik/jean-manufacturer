import type { ReactNode } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/admin/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/admin/ui/tabs";

/** Card with optional tabs; every analytics breakdown uses it so they all look the same. */
export default function InsightCard({
  title,
  description,
  tabs,
  children,
  className = "",
}: {
  title: string;
  description?: string;
  tabs?: { value: string; label: string; content: ReactNode }[];
  children?: ReactNode;
  className?: string;
}) {
  return (
    <Card className={className}>
      <CardHeader>
        <CardTitle>{title}</CardTitle>
        {description && <CardDescription>{description}</CardDescription>}
      </CardHeader>
      <CardContent>
        {tabs ? (
          <Tabs defaultValue={tabs[0].value}>
            <TabsList className="mb-3 h-auto flex-wrap">
              {tabs.map((t) => (
                <TabsTrigger key={t.value} value={t.value} className="text-xs">
                  {t.label}
                </TabsTrigger>
              ))}
            </TabsList>
            {tabs.map((t) => (
              <TabsContent key={t.value} value={t.value}>
                {t.content}
              </TabsContent>
            ))}
          </Tabs>
        ) : (
          children
        )}
      </CardContent>
    </Card>
  );
}
