type FormHeaderProps = {
  title: string
  subtitle: string
}

export const FormHeader = ({ title, subtitle }: FormHeaderProps) => {
    return (
        <div className="w-full flex flex-col gap-2 justify-center items-center">
            <h1 className="text-main-black text-2xl font-semibold leading-6">{title}</h1>
            <p className="text-[#333] font-light text-center tracking-tight text-sm">{subtitle}</p>
        </div>
    )
}