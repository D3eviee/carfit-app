'use client'
import { ButtonHTMLAttributes } from "react"
import { Spinner } from "@/components/spinner"

interface ProfileModalSubmitButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  isPending: boolean
  label?: string
}

export const ProfileModalSubmitButton = ({ isPending, label = "Zapisz", ...props }: ProfileModalSubmitButtonProps) => {
  return (
    <button
      type="submit"
      aria-busy={isPending}
      {...props}
      className="w-full flex justify-center text-center font-semibold text-sm py-3 rounded-xl bg-[#242426] shadow-md text-white hover:cursor-pointer hover:bg-[#333333] disabled:bg-[#CCCCCC] disabled:cursor-not-allowed active:scale-105"
    >
      {isPending ? <Spinner /> : label}
    </button>
  )
}