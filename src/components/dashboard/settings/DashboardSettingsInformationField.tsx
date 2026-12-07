type InformationFieldProps = {
  fieldName: string
  fieldValue?: string | null
}

// Read-only setting (language, country, currency) – no edit button
export const DashboardSettingsInformationField = ({ fieldName, fieldValue }: InformationFieldProps) => {
  return (
    <div className="flex flex-col gap-1">
      <p className="text-main-black text-sm font-medium">{fieldName}</p>
      <p className="text-main-black text-sm font-light">{fieldValue || "Brak"}</p>
    </div>
  )
}