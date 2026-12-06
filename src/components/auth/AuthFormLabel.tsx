import { cn } from "@/utils"

interface AuthFormLabelProps extends React.LabelHTMLAttributes<HTMLLabelElement> {
  labelText: string
}

export const AuthFormLabel = ({ labelText, className, ...props }: AuthFormLabelProps) => {
  return(
    <label {...props} className={cn("text-main-black text-sm pl-1.5 font-medium leading-none", className)}>{labelText}</label>
  )
}