type SettingsPageHeaderProps = {
  title: string
  description: string
  // h1 when it's the page's main title (visibility), h2 when the page already has an h1 (business)
  as?: "h1" | "h2"
}

export const SettingsPageHeader = ({ title, description, as: Heading = "h1" }: SettingsPageHeaderProps) => {
  return (
    <div className="w-full bg-white flex flex-col gap-2 p-5 border-[0.5px] border-[#D4D4D4] shadow-lg rounded-3xl">
      <Heading className="text-base font-medium text-main-black leading-none">{title}</Heading>
      <p className="text-sm text-[#333] leading-none">{description}</p>
    </div>
  )
}