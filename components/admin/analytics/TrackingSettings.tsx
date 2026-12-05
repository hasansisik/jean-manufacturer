"use client";

import { useState } from "react";
import { toast } from "sonner";
import { Trash2 } from "lucide-react";
import { useAppDispatch, useAppSelector } from "@/lib/store/hooks";
import { clearAnalytics, fetchEvents, fetchOverview, fetchVisitors, selectSettingStatus, setTracking } from "@/lib/store/slices/analyticsSlice";
import ConfirmDelete from "@/components/admin/ConfirmDelete";
import { Button } from "@/components/admin/ui/button";
import { Label } from "@/components/admin/ui/label";
import { Switch } from "@/components/admin/ui/switch";

/** Turn tracking on/off and wipe collected data. */
export default function TrackingSettings({ enabled }: { enabled: boolean }) {
  const dispatch = useAppDispatch();
  const status = useAppSelector(selectSettingStatus);
  const [confirm, setConfirm] = useState(false);
  const pending = status === "loading";

  const toggle = async (next: boolean) => {
    const result = await dispatch(setTracking(next));
    if (setTracking.fulfilled.match(result)) toast.success(result.payload.message);
    else toast.error(result.payload ?? "Ayar kaydedilemedi.");
  };

  const clear = async () => {
    const result = await dispatch(clearAnalytics());
    setConfirm(false);
    if (clearAnalytics.fulfilled.match(result)) {
      toast.success(result.payload.message);
      dispatch(fetchOverview({ force: true }));
      dispatch(fetchVisitors({ force: true }));
      dispatch(fetchEvents({ force: true }));
    } else toast.error(result.payload ?? "Silinemedi.");
  };

  return (
    <div className="flex items-center gap-3">
      <div className="flex items-center gap-2">
        <Switch id="tracking" checked={enabled} disabled={pending} onCheckedChange={toggle} />
        <Label htmlFor="tracking" className="text-sm">
          {enabled ? "Takip açık" : "Takip kapalı"}
        </Label>
      </div>
      <Button variant="ghost" size="icon" onClick={() => setConfirm(true)} aria-label="Analitik verilerini sil" title="Analitik verilerini sil">
        <Trash2 />
      </Button>
      <ConfirmDelete
        open={confirm}
        onOpenChange={setConfirm}
        title="Tüm analitik verileri silinsin mi?"
        description="Bütün ziyaretçi ve olay kayıtları kalıcı olarak silinir. Blog yazıları ve teklif talepleri etkilenmez."
        pending={pending}
        onConfirm={clear}
      />
    </div>
  );
}
