"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { Loader2, Mail, Save, Trash2 } from "lucide-react";
import { isLocale, localeNames } from "@/i18n/config";
import { MESSAGE_STATUSES, type ContactMessage, type MessageStatus } from "@/lib/admin-types";
import { useAppDispatch, useAppSelector } from "@/lib/store/hooks";
import {
  deleteMessage,
  fetchMessage,
  messagesActions,
  selectMessagesState,
  updateMessage,
} from "@/lib/store/slices/messagesSlice";
import PageHeader from "@/components/admin/PageHeader";
import ConfirmDelete from "@/components/admin/ConfirmDelete";
import { ErrorBlock, LoadingBlock } from "@/components/admin/AsyncState";
import { formatDate } from "@/components/admin/format";
import { Button } from "@/components/admin/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/admin/ui/card";
import { Label } from "@/components/admin/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/admin/ui/select";
import { Textarea } from "@/components/admin/ui/textarea";

export default function MessageView({ id }: { id: string }) {
  const dispatch = useAppDispatch();
  const { current, saveStatus, deleteStatus } = useAppSelector(selectMessagesState);

  useEffect(() => {
    dispatch(fetchMessage(id)); // skipped if this message is already loaded
  }, [dispatch, id]);

  const message = current.id === id ? current.data : null;
  const crumbs = [
    { label: "Panel", href: "/dashboard" },
    { label: "Teklif talepleri", href: "/dashboard/messages" },
    { label: message?.name ?? "Talep" },
  ];

  if (!message) {
    return (
      <>
        <PageHeader crumbs={crumbs} title="Talep" />
        <div className="p-6">
          {current.id === id && current.status === "failed" ? (
            <ErrorBlock message={current.error ?? "Talep bulunamadı."} onRetry={() => dispatch(fetchMessage(id))} />
          ) : (
            <LoadingBlock rows={5} />
          )}
        </div>
      </>
    );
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

  return (
    <>
      <PageHeader
        crumbs={crumbs}
        title={message.name}
        description={formatDate(message.createdAt, true)}
        actions={
          <Button asChild>
            <a href={`mailto:${message.email}?subject=${encodeURIComponent(`Re: ${message.subject ?? "Teklif talebiniz"}`)}`}>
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
        <MessageForm message={message} saving={saveStatus === "loading"} deleting={deleteStatus === "loading"} />
      </div>
    </>
  );
}

/** Status / note form. The draft lives in Redux (messages.draft); only the dialog toggle is local UI state. */
function MessageForm({ message, saving, deleting }: { message: ContactMessage; saving: boolean; deleting: boolean }) {
  const router = useRouter();
  const dispatch = useAppDispatch();
  const { status, note } = useAppSelector((s) => selectMessagesState(s).draft);
  const [confirm, setConfirm] = useState(false);

  const save = async () => {
    const result = await dispatch(updateMessage());
    if (updateMessage.fulfilled.match(result)) toast.success(result.payload.message);
    else if (result.payload) toast.error(result.payload);
  };

  const remove = async () => {
    const result = await dispatch(deleteMessage(message._id));
    if (deleteMessage.fulfilled.match(result)) {
      toast.success(result.payload.message);
      router.push("/dashboard/messages");
    } else if (result.payload) toast.error(result.payload);
  };

  return (
    <div className="grid content-start gap-6">
      <Card>
        <CardHeader>
          <CardTitle>Takip</CardTitle>
        </CardHeader>
        <CardContent className="grid gap-5">
          <div className="grid gap-2">
            <Label>Durum</Label>
            <Select value={status} onValueChange={(v) => dispatch(messagesActions.draftChanged({ status: v as MessageStatus }))}>
              <SelectTrigger className="w-full">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {MESSAGE_STATUSES.map((s) => (
                  <SelectItem key={s} value={s}>
                    {s}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="grid gap-2">
            <Label htmlFor="note">İç not</Label>
            <Textarea
              id="note"
              rows={5}
              maxLength={2000}
              value={note}
              onChange={(e) => dispatch(messagesActions.draftChanged({ note: e.target.value }))}
              placeholder="Yalnızca panelde görünür (ör. fiyat teklifi gönderildi)"
            />
          </div>
          <Button onClick={save} disabled={saving}>
            {saving ? <Loader2 className="animate-spin" /> : <Save />}
            Kaydet
          </Button>
        </CardContent>
      </Card>

      <Button variant="outline" className="text-destructive" onClick={() => setConfirm(true)}>
        <Trash2 />
        Talebi sil
      </Button>
      <ConfirmDelete
        open={confirm}
        onOpenChange={setConfirm}
        pending={deleting}
        onConfirm={remove}
        title="Talep silinsin mi?"
        description={`${message.name} adlı kişinin talebi kalıcı olarak silinecek.`}
      />
    </div>
  );
}
