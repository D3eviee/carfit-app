import { pluralPl } from "@/utils"

// "Wymiana oleju", "Wymiana oleju i 1 inna usługa", "… i 2 inne usługi", "… i 5 innych usług"
export const getAppointmentTitle = (services: { name: string }[]) => {
  if (services.length === 0) return "Wizyta"

  const others = services.length - 1
  if (others === 0) return services[0].name

  return `${services[0].name} i ${others} ${pluralPl(others, "inna usługa", "inne usługi", "innych usług")}`
}

export const capitalize = (text: string) => text.charAt(0).toUpperCase() + text.slice(1)

