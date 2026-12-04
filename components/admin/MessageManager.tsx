"use client";

import { useState, useTransition } from "react";
import { toast } from "sonner";
import { Loader2, Save, Trash2 } from "lucide-react";
import { deleteMessage, updateMessage } from "@/app/(admin)/actions";
import { MESSAGE_STATUSES, type MessageStatus } from "@/lib/admin-types";
import ConfirmDelete from "@/components/admin/ConfirmDelete";
import { Button } from "@/components/admin/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/admin/ui/card";
import { Label } from "@/components/admin/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/admin/ui/select";
import { Textarea } from "@/components/admin/ui/textarea";

export default function MessageManager({
  id,
  name,
  status: initialStatus,
  note: initialNote,
}: {
  id: string;
  name: string;
  status: MessageStatus;
  note: string;
}) {
  const [status, setStatus] = useState<MessageStatus>(initialStatus);
  const [note, setNote] = useState(initialNote);
  const [confirm, setConfirm] = useState(false);
  const [saving, startSave] = useTransition();
  const [deleting, startDelete] = useTransition();

  const save = () =>
    startSave(async () => {
      const res = await updateMessage(id, { status, note });
      if (res.ok) toast.success(res.message);
      else toast.error(res.error);
    });

  const remove = () =>
    startDelete(async () => {
      const res = await deleteMessage(id); // redirects on success
      if (res && !res.ok) toast.error(res.error);
    });

  return (
    <div className="grid content-start gap-6">
      <Card>
        <CardHeader>
          <CardTitle>Takip</CardTitle>
        </CardHeader>
        <CardContent className="grid gap-5">
          <div className="grid gap-2">
            <Label>Durum</Label>
            <Select value={status} onValueChange={(v) => setStatus(v as MessageStatus)}>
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
              onChange={(e) => setNote(e.target.value)}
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
        description={`${name} adlı kişinin talebi kalıcı olarak silinecek.`}
      />
    </div>
  );
}
