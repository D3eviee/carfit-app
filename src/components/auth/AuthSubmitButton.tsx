import { ButtonHTMLAttributes } from "react"
import { Spinner } from "@/components/spinner"
import { cn } from "@/utils"

interface BusinessOnboardingButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  label: string
  isLoading?: boolean
}

export const AuthSubmitButton = ({ label, isLoading = false, disabled, type = "submit", className, ...props }: BusinessOnboardingButtonProps) => {
  return (
    <button 
      {...props}
      type={type}
      disabled={disabled || isLoading}
      aria-busy={isLoading}
      className={cn(
        "w-full text-center font-semibold text-sm py-3 rounded-xl bg-[#242426] shadow-md text-white hover:cursor-pointer hover:bg-[#333333] disabled:bg-[#CCCCCC] disabled:cursor-not-allowed active:scale-xs", className )}
    >
      {isLoading ? <Spinner /> : label}
    </button>
    )
}