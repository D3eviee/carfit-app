import { LocationSettings } from "@/lib/schema"
import { DashboardSettingsBusinessLocationEditButton } from "./DashboardSettingsBusinessLocationEditButton";
import { DashboardSettingsInformationField } from "../DashboardSettingsInformationField";

const LOCATION_FIELDS: { key: keyof LocationSettings; label: string }[] = [
  { key: "town", label: "Miasto" },
  { key: "district", label: "Dzielnica" },
  { key: "zipcode", label: "Kod pocztowy" },
  { key: "street", label: "Ulica" },
]

export const DashboardSettingsBusinessLocation = ({ locationData }: { locationData: LocationSettings }) => {
  return (
    <div className="w-full bg-white flex flex-col gap-2 p-5 border-[0.5px] border-[#D4D4D4] shadow-lg rounded-3xl">
      <div className="w-full flex justify-end">
        <DashboardSettingsBusinessLocationEditButton locationData={locationData} />
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {LOCATION_FIELDS.map((field) => (
          <DashboardSettingsInformationField key={field.key} fieldName={field.label} fieldValue={locationData[field.key]} />
        ))}
      </div>
    </div>
  )
}