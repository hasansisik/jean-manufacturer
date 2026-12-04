import type { Metadata } from "next";
import { MESSAGE_STATUSES, type MessageStatus } from "@/lib/admin-types";
import MessagesView from "@/components/admin/views/MessagesView";

export const metadata: Metadata = { title: "Teklif talepleri" };

export default async function MessagesPage({ searchParams }: PageProps<"/dashboard/messages">) {
  const { status } = await searchParams;
  const initialStatus = (MESSAGE_STATUSES as readonly string[]).includes(String(status)) ? (status as MessageStatus) : "";
  return <MessagesView initialStatus={initialStatus} />;
}
