import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Mail } from "lucide-react";
import { ApiError } from "@/lib/api";
import { adminFetch, type ContactMessage } from "@/lib/admin";
import { localeNames, isLocale } from "@/i18n/config";
import PageHeader from "@/components/admin/PageHeader";
import MessageManager from "@/components/admin/MessageManager";
import { formatDate } from "@/components/admin/format";
import { Button } from "@/components/admin/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/admin/ui/card";

export const metadata: Metadata = { title: "Talep detayı" };

export default async function MessagePage({ params }: PageProps<"/dashboard/messages/[id]">) {
  const { id } = await params;
  let message: ContactMessage;
  try {
    message = (await adminFetch<{ message: ContactMessage }>(`/contact-messages/${id}`)).message;
  } catch (error) {
    if (error instanceof ApiError && error.status === 404) notFound();
    throw error;
  }

  const fields = [
    ["E-posta", message.email],
    ["Telefon", message.phone],
    ["Firma / marka", message.company],
    ["Ülke", message.country],
    ["Ürün", message.product],
    ["Tahmini adet", message.quantity],
    ["Form dili", message.locale && isLocale(message.locale) ? localeNames[message.locale] : message.locale],
  ].filter(([, v]) => v) as [string, string][];

  const replySubject = encodeURIComponent(`Re: ${message.subject ?? "Teklif talebiniz"}`);

  return (
    <>
      <PageHeader
        crumbs={[{ label: "Panel", href: "/dashboard" }, { label: "Teklif talepleri", href: "/dashboard/messages" }, { label: message.name }]}
        title={message.name}
        description={formatDate(message.createdAt, true)}
        actions={
          <Button asChild>
            <a href={`mailto:${message.email}?subject=${replySubject}`}>
              <Mail />
              E-postayla yanıtla
            </a>
          </Button>
        }
      />
      <div className="grid gap-6 p-6 xl:grid-cols-[1fr_340px]">
        <Card>
          <CardHeader>
            <CardTitle>{message.subject}</CardTitle>
            <CardDescription>Gönderilen mesaj</CardDescription>
          </CardHeader>
          <CardContent className="grid gap-6">
            <p className="whitespace-pre-wrap leading-relaxed">{message.message}</p>
            <dl className="grid gap-x-6 gap-y-4 border-t pt-6 sm:grid-cols-2">
              {fields.map(([label, value]) => (
                <div key={label}>
                  <dt className="text-xs text-muted-foreground">{label}</dt>
                  <dd className="mt-0.5 break-words text-sm">{value}</dd>
                </div>
              ))}
            </dl>
          </CardContent>
        </Card>
        <MessageManager id={message._id} name={message.name} status={message.status} note={message.note ?? ""} />
      </div>
    </>
  );
}
