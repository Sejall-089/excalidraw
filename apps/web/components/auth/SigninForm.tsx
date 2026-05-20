"use client";

import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { signinSchema, SigninInput } from "@repo/common/zodSchema";
import { AuthButton } from "./AuthButton";
import axios from "axios";
import { BACKEND_URL } from "@/config";

export function SigninForm() {
  const router = useRouter();

  const {
    register,
    handleSubmit,

    formState: { errors, isSubmitting },
  } = useForm<SigninInput>({
    resolver: zodResolver(signinSchema),
  });

  async function onSubmit(data: SigninInput) {
    try {
      const response = await axios.post(`${BACKEND_URL}/signin`, data);

      localStorage.setItem("token", response.data.token);
      router.push("/create-room");
    } catch (error) {
      console.log(error);
    }
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <div className="mb-3">
        <label className="mb-1 block font-mono text-[9px] uppercase tracking-[0.14em] text-[#383838]">
          Email
        </label>

        <input
          type="email"
          {...register("email")}
          placeholder="you@domain.com"
          className="w-full rounded-md border border-[#1e1e1e] bg-[#0d0d0d] px-3 py-2 font-mono text-[12px] text-[#d0d0d0] outline-none"
        />

        {errors.email && (
          <p className="mt-1 text-xs text-red-400">{errors.email.message}</p>
        )}
      </div>

      <div className="mb-3">
        <label className="mb-1 block font-mono text-[9px] uppercase tracking-[0.14em] text-[#383838]">
          Password
        </label>

        <input
          type="password"
          {...register("password")}
          placeholder="••••••••"
          className="w-full rounded-md border border-[#1e1e1e] bg-[#0d0d0d] px-3 py-2 font-mono text-[12px] text-[#d0d0d0] outline-none"
        />

        {errors.password && (
          <p className="mt-1 text-xs text-red-400">{errors.password.message}</p>
        )}
      </div>

      <AuthButton disabled={isSubmitting}>
        {isSubmitting ? "Signing in..." : "Sign in →"}
      </AuthButton>
    </form>
  );
}
