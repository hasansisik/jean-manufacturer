import type { Metadata } from "next";
import MessageView from "@/components/admin/views/MessageView";

export const metadata: Metadata = { title: "Talep detayı" };

export default async function MessagePage({ params }: PageProps<"/dashboard/messages/[id]">) {
  const { id } = await params;
  return <MessageView id={id} />;
}
