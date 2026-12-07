const VIEW_TITLES: Record<string, { title: string; subtitle: string }> = {
  details: { title: "Szczegóły", subtitle: "Zarządzaj danymi swojego serwisu" },
  locations: { title: "Lokalizacja", subtitle: "Zarządzaj lokalizacją swojego serwisu" },
  links: { title: "Linki", subtitle: "Dodaj, usuń lub edytuj linki do swoich mediów społecznościowych" },
}

export const DashboardSettingsViewTitle = ({ openView }: { openView: string }) => {
  const header = VIEW_TITLES[openView] ?? VIEW_TITLES.details

  return (
    <div className="w-full bg-white flex flex-col gap-2 p-5 border-[0.5px] border-[#D4D4D4] shadow-lg rounded-3xl">
      <h2 className="text-base font-medium text-main-black leading-none">{header.title}</h2>
      <p className="text-sm text-[#333] leading-none">{header.subtitle}</p>
    </div>
  )
}