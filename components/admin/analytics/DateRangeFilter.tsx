"use client";

import { useState } from "react";
import { format, parseISO, subMonths } from "date-fns";
import { tr as trDateFns } from "date-fns/locale";
import type { DateRange } from "react-day-picker";
import { tr } from "react-day-picker/locale";
import { CalendarDays } from "lucide-react";
import { useAppDispatch, useAppSelector } from "@/lib/store/hooks";
import { analyticsActions, selectRange } from "@/lib/store/slices/analyticsSlice";
import { RANGE_PRESETS, type RangePreset } from "@/lib/analytics-types";
import { Button } from "@/components/admin/ui/button";
import { Calendar } from "@/components/admin/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/admin/ui/popover";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/admin/ui/select";

const day = (d: Date) => format(d, "yyyy-MM-dd");
const pretty = (iso: string) => format(parseISO(iso), "d MMM yyyy", { locale: trDateFns });

/** Preset periods plus a two-month calendar for any custom day range. */
export default function DateRangeFilter() {
  const dispatch = useAppDispatch();
  const range = useAppSelector(selectRange);
  const [open, setOpen] = useState(false);
  const [draft, setDraft] = useState<DateRange | undefined>();
  // Set when the calendar opens (event handler), so rendering stays pure
  const [today, setToday] = useState<Date | null>(null);

  const openCalendar = (next: boolean) => {
    if (next) {
      setDraft(range.startDate ? { from: parseISO(range.startDate), to: parseISO(range.endDate) } : undefined);
      setToday(new Date());
    }
    setOpen(next);
  };

  const apply = () => {
    if (!draft?.from) return;
    dispatch(analyticsActions.rangeChanged({ startDate: day(draft.from), endDate: day(draft.to ?? draft.from) }));
    setOpen(false);
  };

  return (
    <div className="flex flex-wrap items-center gap-2">
      <Select
        value={range.preset ?? "custom"}
        onValueChange={(v) => v !== "custom" && dispatch(analyticsActions.rangeChanged({ preset: v as RangePreset }))}
      >
        <SelectTrigger className="w-40" aria-label="Dönem">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          {RANGE_PRESETS.map((p) => (
            <SelectItem key={p.value} value={p.value}>
              {p.label}
            </SelectItem>
          ))}
          {range.startDate && <SelectItem value="custom">Özel aralık</SelectItem>}
        </SelectContent>
      </Select>

      <Popover open={open} onOpenChange={openCalendar}>
        <PopoverTrigger asChild>
          <Button variant="outline" className="font-normal">
            <CalendarDays />
            {range.startDate
              ? range.startDate === range.endDate
                ? pretty(range.startDate)
                : `${pretty(range.startDate)} – ${pretty(range.endDate)}`
              : "Tarih seç"}
          </Button>
        </PopoverTrigger>
        <PopoverContent className="w-auto p-0" align="end">
          <Calendar
            mode="range"
            locale={tr}
            numberOfMonths={2}
            selected={draft}
            onSelect={setDraft}
            defaultMonth={draft?.from ?? (today ? subMonths(today, 1) : undefined)}
            disabled={today ? { after: today } : undefined}
          />
          <div className="flex items-center justify-between gap-3 border-t p-3">
            <p className="text-xs text-muted-foreground">
              {draft?.from ? `${format(draft.from, "d MMM", { locale: trDateFns })} – ${draft.to ? format(draft.to, "d MMM yyyy", { locale: trDateFns }) : "…"}` : "Başlangıç ve bitiş gününü seçin"}
            </p>
            <Button size="sm" onClick={apply} disabled={!draft?.from}>
              Uygula
            </Button>
          </div>
        </PopoverContent>
      </Popover>
    </div>
  );
}
