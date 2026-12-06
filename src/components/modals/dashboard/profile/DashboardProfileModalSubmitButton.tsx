'use client'
import { ButtonHTMLAttributes } from "react"
import { Spinner } from "@/components/spinner"
import { cn } from "@/utils"

interface DashboardProfileModalSubmitButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  isPending: boolean
  label?: string
}

export const DashboardProfileModalSubmitButton = ({
  isPending,
  label = "Zapisz",
  disabled,
  className,
  type = "submit",
  ...props
}: DashboardProfileModalSubmitButtonProps) => {
  return (
    <button
      {...props}
      type={type}
      disabled={disabled || isPending}
      aria-busy={isPending}
      className={cn(
        "w-full text-center font-semibold text-sm py-3 rounded-xl bg-[#242426] shadow-md text-white hover:cursor-pointer hover:bg-[#333333] disabled:bg-[#CCCCCC] disabled:cursor-not-allowed active:scale-105",
        className
      )}
    >
      {isPending ? <Spinner /> : label}
    </button>
  )
}