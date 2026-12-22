import { notFound } from "next/navigation";
import { MobileRoom } from "@/components/MobileRoom";
import { ROOMS, roomBySlug } from "@/data/catalog";

export function generateStaticParams() {
  return ROOMS.map((room) => ({ slug: room.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const room = roomBySlug(slug);
  return {
    title: room ? `TECHVERSE App — ${room.name}` : "TECHVERSE App",
  };
}

export default async function MobileRoomPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  if (!roomBySlug(slug)) notFound();
  return <MobileRoom slug={slug} />;
}
