import { cn } from "@/utils"
interface FormLabelProps extends React.LabelHTMLAttributes<HTMLLabelElement> {
  labelText: string
}

export const FormLabel = ({ labelText, className, ...props }: FormLabelProps) => {
  return (
    <label {...props} className={cn("text-main-black text-sm pl-1.5 font-medium leading-none", className)}>
      {labelText}
    </label>
  )
}