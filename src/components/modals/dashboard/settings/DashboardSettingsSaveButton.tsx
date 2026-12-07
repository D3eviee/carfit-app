'use client'

import { ButtonHTMLAttributes } from "react"
import { Spinner } from "@/components/spinner"
import { cn } from "@/utils"

interface DashboardSettingsSaveButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  isPending: boolean
}

export const DashboardSettingsSaveButton = ({ isPending, disabled, type = "button", className, ...props }: DashboardSettingsSaveButtonProps) => {
  return (
    <button
      {...props}
      type={type}
      disabled={disabled || isPending}
      aria-busy={isPending}
      className={cn(
        "w-full text-center font-semibold text-sm py-3 rounded-2xl bg-main-black shadow-md text-white hover:cursor-pointer hover:bg-[#333333] disabled:bg-[#555] disabled:cursor-not-allowed active:scale-[0.98]",
        className
      )}
    >
      {isPending ? <Spinner color="#FFF" /> : "Zapisz"}
    </button>
  )
}