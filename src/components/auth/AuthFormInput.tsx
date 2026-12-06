import { UseFormRegisterReturn } from "react-hook-form"
import { cn } from "@/utils"

export const authFieldClass = "w-full bg-[#F6F7FB] px-2 py-2.5 text-sm text-main-black rounded-xl border outline-none border-transparent focus:border-[#D4D4D4]"

type AuthFormInputProps = React.ComponentProps<"input"> & {
  register?: UseFormRegisterReturn // kept so your other auth forms keep working
}

export const AuthFormInput = ({ register, className, ...props }: AuthFormInputProps) => {
  return <input {...props} {...register} className={cn(authFieldClass, className)} />
}

export const AuthFormTextarea = ({ className, ...props }: React.ComponentProps<"textarea">) => {
  return <textarea {...props} className={cn(authFieldClass, className)} />
}