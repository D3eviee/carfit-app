import { BusinessSocialLinks } from "@/lib/schema"
import { DashboardSettingsBusinessLinksEditButton } from "./DashboardSettingsBusinessLinksEditButton";
import { DashboardSettingsInformationField } from "../DashboardSettingsInformationField";

export type SocialLinksData = { [K in keyof BusinessSocialLinks]?: string | null }

const LINK_FIELDS: { key: keyof BusinessSocialLinks; label: string }[] = [
  { key: "facebookUrl", label: "Facebook" },
  { key: "instagramUrl", label: "Instagram" },
  { key: "websiteUrl", label: "Strona internetowa" },
]

export const DashboardSettingsBusinessLinks = ({ links }: { links: SocialLinksData }) => {
  return (
    <div className="w-full bg-white flex flex-col gap-2 p-5 border-[0.5px] border-[#D4D4D4] shadow-lg rounded-3xl">
      <div className="w-full flex justify-end">
        <DashboardSettingsBusinessLinksEditButton linksData={links} />
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {LINK_FIELDS.map((field) => (
          <DashboardSettingsInformationField key={field.key} fieldName={field.label} fieldValue={links[field.key]} />
        ))}
      </div>
    </div>
  )
}