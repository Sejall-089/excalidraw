"use client";

import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { createRoomSchema, CreateRoomInput } from "@repo/common/zodSchema";
import { AuthButton } from "./AuthButton";
import axios from "axios";
import { BACKEND_URL } from "@/config";

export function RoomForm() {
  const router = useRouter();

  const {
    register,
    handleSubmit,

    formState: { errors, isSubmitting },
  } = useForm<CreateRoomInput>({
    resolver: zodResolver(createRoomSchema),
  });

  async function onSubmit(data: CreateRoomInput) {
    try {
      const token = localStorage.getItem("token");

      if (!token) {
        router.push("/signin");
        return;
      }

      await axios.post(
        `${BACKEND_URL}/create-room/${data.slug}`,
        {},
        {
          headers: {
            Authorization: token,
          },
        },
      );

      router.push(`/room/${data.slug}`);
    } catch (error) {
      console.log(error);
      alert("Failed to create room");
    }
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <div className="mb-3">
        <label className="mb-1 block font-mono text-[9px] uppercase tracking-[0.14em] text-[#383838]">
          Room ID
        </label>

        <input
          {...register("slug")}
          placeholder="general-42"
          className="w-full rounded-md border border-[#1e1e1e] bg-[#0d0d0d] px-3 py-2 font-mono text-[12px] text-[#d0d0d0] outline-none"
        />

        {errors.slug && (
          <p className="mt-1 text-xs text-red-400">{errors.slug.message}</p>
        )}
      </div>

      <AuthButton disabled={isSubmitting}>
        {isSubmitting ? "Entering..." : "Enter room →"}
      </AuthButton>
    </form>
  );
}
