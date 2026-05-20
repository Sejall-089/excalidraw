import { RoomClient } from "@/components/room/RoomClient";
import { BACKEND_URL } from "@/config";
import axios from "axios";

export default async function RoomPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  try {
    const { slug } = await params;
    const response = await axios.get(`${BACKEND_URL}/get-roomId/${slug}`);

    const roomId = response.data.roomId;

    return (
      <div className="min-h-screen bg-[#0a0a0a] text-[#d0d0d0]">
        <RoomClient roomId={roomId} />
      </div>
    );
  } catch (error) {
    console.error("API ERROR:", error);

    return <div>Backend connection failed</div>;
  }
}
