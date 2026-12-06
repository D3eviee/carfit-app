'use client'
import { ButtonHTMLAttributes } from "react"
import { cn } from "@/utils"

export const DashboardProfileEditButton = ({ className, type = "button", ...props }: ButtonHTMLAttributes<HTMLButtonElement>) => {
  return (
    <button
      {...props}
      type={type}
      className={cn(
        "w-fit text-center text-sm px-4 py-2 rounded-2xl bg-linear-to-b from-[#313131] to-[#141414] shadow-md text-[#F2F2F7] hover:cursor-pointer hover:bg-[#333333]",
        className
      )}
    />
  )
}