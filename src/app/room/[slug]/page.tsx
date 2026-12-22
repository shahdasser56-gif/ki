import Link from "next/link";
import { notFound } from "next/navigation";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { RoomStudio } from "@/components/RoomStudio";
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
    title: room
      ? `Explore Your ${room.name} — TECHVERSE`
      : "TECHVERSE — Room shopping",
  };
}

export default async function RoomPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  if (!roomBySlug(slug)) notFound();

  return (
    <div className="min-h-screen bg-warm">
      <Header />
      <RoomStudio slug={slug} />
      <Footer />
      <div className="border-t border-line bg-white px-6 py-6 text-center lg:px-10">
        <p className="text-[12px] text-slate-ink">
          Not sure where to start?{" "}
          <Link href="/room/home-office" className="font-semibold text-blue">
            Explore the house
          </Link>{" "}
          and let the rooms choose for you.
        </p>
      </div>
    </div>
  );
}
