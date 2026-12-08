import { LabelHTMLAttributes } from "react"
import { cn } from "@/utils"

interface DashboardCalendarModalLabelProps extends LabelHTMLAttributes<HTMLLabelElement> {
  labelText: string
}

export const DashboardCalendarModalLabel = ({ labelText, className, ...props }: DashboardCalendarModalLabelProps) => {
  return (
    <label {...props} className={cn("text-main-black text-sm pl-1.5 font-medium leading-none", className)}>
      {labelText}
    </label>
  )
}