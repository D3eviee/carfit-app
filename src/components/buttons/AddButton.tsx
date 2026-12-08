
'use client'
import { ButtonHTMLAttributes } from "react"
import { cn } from "@/utils"

export const AddButton = ({ children, className, type = "button", ...props }: ButtonHTMLAttributes<HTMLButtonElement>) => {
  return (
    <button
      {...props}
      type={type}
      className={cn(
        "py-1.5 px-4 text-sm text-white bg-main-black rounded-xl shadow-sm outline-none cursor-pointer hover:bg-[#333] active:scale-xs focus-visible:ring-2 focus-visible:ring-[#999]",
        className
      )}
    >
      {children}
    </button>
  )
}