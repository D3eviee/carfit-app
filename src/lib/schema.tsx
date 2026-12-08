import z from 'zod'
import { SERVICES_CATEGORIES } from "@/lib/constants/search"
import { DAYS_OF_WEEK } from "@/utils"

const CATEGORY_NAMES: string[] = SERVICES_CATEGORIES.map((category) => category.name)
const TIME_RE = /^([01]\d|2[0-3]):[0-5]\d$/

export const supportFormSchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, "Podaj imię")
    .max(120, "Imię może mieć maksymalnie 120 znaków"),
  email: z
    .string()
    .trim()
    .min(1, "Podaj email")
    .max(254, "Email może mieć maksymalnie 254 znaki")
    .email({ message: "Niepoprawny format adresu email" })
    .toLowerCase(),
  title: z
    .string()
    .trim()
    .min(1, "Podaj tytuł zgłoszenia")
    .max(100, "Tytuł może mieć maksymalnie 100 znaków"),
  content: z
    .string()
    .trim()
    .min(10, "Opisz dokładnie, czego dotyczy zgłoszenie")
    .max(1000, "Opis może mieć maksymalnie 1000 znaków"),
})
export type SupportFormSchema = z.infer<typeof supportFormSchema>

// Shared fields – one definition for client and business forms
const emailField = z
  .string()
  .trim()
  .min(1, "Wprowadź adres e-mail")
  .max(254, "Adres e-mail jest za długi")
  .email({ message: "Nieprawidłowy format adresu email" })
  .toLowerCase()

const newPasswordField = z
  .string()
  .min(8, "Hasło musi mieć co najmniej 8 znaków")
  .max(72, "Hasło może mieć maksymalnie 72 znaki")
  .regex(/[A-Z]/, "Hasło musi zawierać co najmniej jedną wielką literę")
  .regex(/\d/, "Hasło musi zawierać co najmniej jedną cyfrę")

const phoneField = z
  .string()
  .transform((value) => value.replace(/\s/g, ""))
  .refine((value) => /^\d{9}$/.test(value), { message: "Numer telefonu musi składać się z 9 cyfr" })

export const clientOnboardingData = z.object({
  name: z
    .string()
    .trim()
    .min(1, "Wprowadź imię i nazwisko")
    .max(80, "Imię i nazwisko może mieć maksymalnie 80 znaków"),
  email: emailField,
  password: newPasswordField,
  phone: phoneField,
})
export type ClientOnboardingData = z.infer<typeof clientOnboardingData>


export const loginDataSchema = z.object({
  email: emailField,
  password: z.string().min(1, "Wprowadź hasło").max(72, "Hasło jest za długie"),
})
export type LoginDataSchema = z.infer<typeof loginDataSchema>

export const businessOnboardingSchema = z.object({
  email: z
    .string()
    .trim()
    .min(1, "Wprowadź adres e-mail")
    .max(254, "Adres e-mail jest za długi")
    .email({ message: "Nieprawidłowy format adresu email" })
    .toLowerCase(),
  password: z
    .string()
    .min(8, "Hasło musi mieć co najmniej 8 znaków")
    .max(72, "Hasło może mieć maksymalnie 72 znaki")
    .regex(/[A-Z]/, "Hasło musi zawierać co najmniej jedną wielką literę")
    .regex(/\d/, "Hasło musi zawierać co najmniej jedną cyfrę"),
  repeatedPassword: z
    .string()
    .min(8, "Hasło jest za krótkie"),
  businessCategory: z
    .string({ message: "Kategoria nie została wybrana" })
    .refine((value) => CATEGORY_NAMES.includes(value), "Kategoria nie została wybrana"),
  businessName: z
    .string()
    .trim()
    .min(1, "Brak nazwy biznesu")
    .max(50, "Nazwa może mieć maksymalnie 50 znaków"),
  businessOwner: z
    .string()
    .trim()
    .min(1, "Podaj imię i nazwisko")
    .max(40, "Imię i nazwisko może mieć maksymalnie 40 znaków"),
  businessPhone: z
    .string()
    .transform((value) => value.replace(/\s/g, ""))
    .refine((value) => /^\d{9}$/.test(value), { message: "Numer telefonu musi składać się z 9 cyfr" }),
  businessTown: z
    .string()
    .trim()
    .min(1, "Nie podano miasta")
    .max(60, "Nazwa miasta jest za długa"),
  businessZipcode: z
    .string()
    .trim()
    .regex(/^\d{2}-\d{3}$/, "Nieprawidłowy format kodu pocztowego"),
  businessDistrict: z
    .string()
    .trim()
    .min(1, "Nie podano dzielnicy")
    .max(60, "Nazwa dzielnicy jest za długa"),
  businessStreet: z
    .string()
    .trim()
    .min(1, "Nie podano adresu")
    .max(100, "Adres jest za długi"),
  businessDescription: z
    .string()
    .trim()
    .min(1, "Powiedz nam coś o sobie. Pole nie może być puste")
    .max(400, "Osiągnięto maksymalną ilość znaków"),
})
export type BusinessOnboardingSchema = z.infer<typeof businessOnboardingSchema>
// policyAcceptance: boolean(({ message: "Policy and privacy rules not accepted" }),),

const passwordsMatch = {
  check: (data: { password: string; repeatedPassword: string }) => data.password === data.repeatedPassword,
  options: { path: ["repeatedPassword"], message: "Hasła muszą być identyczne" },
}

// One schema per step
export const businessOnboardingEmailSchema = businessOnboardingSchema
  .pick({ email: true, password: true, repeatedPassword: true })
  .refine(passwordsMatch.check, passwordsMatch.options)

export const businessOnboardingInformationSchema = businessOnboardingSchema.pick({
  businessName: true,
  businessOwner: true,
  businessPhone: true,
})

export const businessOnboardingAddressSchema = businessOnboardingSchema.pick({
  businessTown: true,
  businessDistrict: true,
  businessZipcode: true,
  businessStreet: true,
})

export const businessOnboardingAboutSchema = businessOnboardingSchema.pick({
  businessDescription: true,
})

export type BusinessOnboardingEmailSchema = z.infer<typeof businessOnboardingEmailSchema>
export type BusinessOnboardingInformationSchema = z.infer<typeof businessOnboardingInformationSchema>
export type BusinessOnboardingAddressSchema = z.infer<typeof businessOnboardingAddressSchema>
export type BusinessOnboardingAboutSchema = z.infer<typeof businessOnboardingAboutSchema>

// Full account – used by the server action
export const businessAccountSchema = businessOnboardingSchema.refine(passwordsMatch.check, passwordsMatch.options)

export const workingDaySchema = z
  .object({
    dayOfWeek: z.string().refine((day) => DAYS_OF_WEEK.includes(day), "Nieprawidłowy dzień"),
    isOpen: z.boolean(),
    open: z.string().regex(TIME_RE, "Nieprawidłowa godzina"),
    close: z.string().regex(TIME_RE, "Nieprawidłowa godzina"),
  })
  .refine((day) => !day.isOpen || day.open < day.close, "Godzina otwarcia musi być przed zamknięciem")

const uniqueDays = (days: { dayOfWeek: string }[]) => new Set(days.map((day) => day.dayOfWeek)).size === days.length

// Onboarding – exactly 7 days
export const workingDaysSchema = z.array(workingDaySchema).length(7).refine(uniqueDays, "Każdy dzień musi wystąpić raz")

// Settings – 1 to 7 days, each at most once
export const workingDaysUpdateSchema = z.array(workingDaySchema).min(1).max(7).refine(uniqueDays, "Każdy dzień musi wystąpić raz")

export type WorkingDay = {
  dayOfWeek: string
  isOpen: boolean
  open: string
  close: string
}

//DASHBOARD
// schema for changing personal information on dashboard profile page
// DASHBOARD
// schema for changing personal information on dashboard profile page
export const dashboardProfileEditPersonalData = z.object({
  owner: z
    .string()
    .trim()
    .min(1, "Wprowadź imię i nazwisko")
    .max(40, "Imię i nazwisko może mieć maksymalnie 40 znaków"),
  email: emailField,
  phone: phoneField,
})

export type DashboardProfileEditPersonalData = z.infer<typeof dashboardProfileEditPersonalData>

export const changePasswordSchema = z
  .object({
    currentPassword: z.string().min(1, "Wprowadź obecne hasło").max(72, "Hasło jest za długie"),
    newPassword: newPasswordField,
    repeatNewPassword: z.string().min(1, "Powtórz nowe hasło"),
  })
  .refine((data) => data.newPassword === data.repeatNewPassword, {
    message: "Hasła muszą się zgadzać",
    path: ["repeatNewPassword"],
  })

export type ChangePasswordInput = z.infer<typeof changePasswordSchema>


// DASHBOARD -> SERVICES
export const categoryNameSchema = z.object({
  categoryName: z.string().trim().min(1, "Podaj nazwę kategorii").max(50, "Nazwa może mieć maksymalnie 50 znaków"),
})
export type CategoryName = z.infer<typeof categoryNameSchema>

export const SERVICE_NAME_MAX = 100
export const SERVICE_DESCRIPTION_MAX = 250

export const addServiceSchema = z.object({
  name: z.string().trim().min(1, "Podaj nazwę usługi").max(SERVICE_NAME_MAX, `Nazwa może mieć maksymalnie ${SERVICE_NAME_MAX} znaków`),
  description: z.string().trim().max(SERVICE_DESCRIPTION_MAX, `Opis może mieć maksymalnie ${SERVICE_DESCRIPTION_MAX} znaków`),
  categoryId: z.string().min(1, "Wybierz kategorię"),
  price: z.string().trim().regex(/^\d{1,6}([.,]\d{1,2})?$/, "Podaj cenę, np. 150 lub 99,99"),
  duration: z
    .number()
    .int()
    .min(15, "Wybierz czas trwania")
    .max(360, "Maksymalny czas to 6h")
    .refine((minutes) => minutes % 15 === 0, "Nieprawidłowy czas trwania"),
})
export type AddService = z.infer<typeof addServiceSchema>

// CLIENT PROFILE SCHEMAS
// SCHEMA FOR CHANGING CLIENT DATA ON PERSONAL PAGE
export const changeClientProfileData = z.object({
  name: z
    .string()
    .trim()
    .min(1, "Wprowadź imię i nazwisko")
    .max(80, "Imię i nazwisko może mieć maksymalnie 80 znaków"),
  email: emailField,
  phone: phoneField,
})
export type ChangeClientProfileData = z.infer<typeof changeClientProfileData>

// CLIENT PROFILE -> CARS
export const addNewCarSchema = z.object({
  brand: z.string().trim().min(1, "Podaj markę pojazdu").max(40, "Marka może mieć maksymalnie 40 znaków"),
  model: z.string().trim().min(1, "Podaj model").max(40, "Model może mieć maksymalnie 40 znaków"),
  year: z
    .string()
    .trim()
    .regex(/^\d{4}$/, "Data musi zawierać dokładnie 4 cyfry")
    .refine((value) => Number(value) >= 1900 && Number(value) <= new Date().getFullYear() + 1, "Podaj prawidłowy rok produkcji"),
})
export type AddNewCar = z.infer<typeof addNewCarSchema>


// DASHBOARD -> CALENDAR (shared by the form and the server action)
export const addNewAppointmentManualSchema = z.object({
  category: z.string().min(1, "Wybierz kategorię"),
  service: z.string().min(1, "Wybierz usługę"),
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Wybierz dzień"),
  time: z.string().regex(/^([01]\d|2[0-3]):[0-5]\d$/, "Wybierz godzinę"),
  clientName: z.string().trim().min(1, "Podaj imię i nazwisko").max(60, "Maksymalnie 60 znaków"),
  clientPhone: phoneField,
  clientCar: z.string().trim().max(60, "Maksymalnie 60 znaków"),
  description: z.string().trim().max(250, "Maksymalnie 250 znaków"),
})
export type AddNewAppointmentManual = z.infer<typeof addNewAppointmentManualSchema>

export const locationSettingsSchema = z.object({
  town: z.string().trim().min(1, "Nie podano miasta").max(60, "Nazwa miasta jest za długa"),
  zipcode: z.string().trim().regex(/^\d{2}-\d{3}$/, "Nieprawidłowy format kodu pocztowego"),
  district: z.string().trim().min(1, "Nie podano dzielnicy").max(60, "Nazwa dzielnicy jest za długa"),
  street: z.string().trim().min(1, "Nie podano adresu").max(100, "Adres jest za długi"),
})
export type LocationSettings = z.infer<typeof locationSettingsSchema>




// DASHBOARD -> SETTINGS
// Empty, or a full http(s) address – nothing else is shown as a link on the public page
const optionalUrlField = z
  .string()
  .trim()
  .max(300, "Adres jest za długi")
  .refine(
    (value) => value === "" || (/^https?:\/\//i.test(value) && URL.canParse(value)),
    "Podaj adres zaczynający się od https:// lub zostaw puste"
  )

export const businessSocialLinksSchema = z.object({
  facebookUrl: optionalUrlField,
  instagramUrl: optionalUrlField,
  websiteUrl: optionalUrlField,
})
export type BusinessSocialLinks = z.infer<typeof businessSocialLinksSchema>

// DASHBOARD -> SETTINGS
export const businessNameSchema = z.object({
  businessName: z
    .string()
    .trim()
    .min(1, "Brak nazwy biznesu")
    .max(50, "Nazwa może mieć maksymalnie 50 znaków"),
})
export type BusinessName = z.infer<typeof businessNameSchema>

// DASHBOARD -> LISTINGS
export const offerSchema = z.object({
  offer: z.string().trim().min(1, "Opisz swoją ofertę").max(1000, "Oferta może mieć maksymalnie 1000 znaków"),
})
export type Offer = z.infer<typeof offerSchema>



// USER -> ANNOUNCEMENTS
export const ANNOUNCEMENT_TITLE_MAX = 100
export const ANNOUNCEMENT_PLACE_MAX = 60
export const ANNOUNCEMENT_DESCRIPTION_MAX = 1000

export const announcementSchema = z.object({
  title: z
    .string()
    .trim()
    .min(3, "Temat musi mieć co najmniej 3 znaki")
    .max(ANNOUNCEMENT_TITLE_MAX, `Temat może mieć maksymalnie ${ANNOUNCEMENT_TITLE_MAX} znaków`),
  category: z.string().refine((value) => SERVICES_CATEGORIES.some((category) => category.name === value), "Wybierz kategorię"),
  carId: z.string().min(1, "Wybierz samochód").max(64, "Wybierz samochód"),
  town: z.string().trim().min(2, "Podaj miasto").max(ANNOUNCEMENT_PLACE_MAX, "Nazwa miasta jest za długa"),
  district: z.string().trim().min(2, "Podaj dzielnicę").max(ANNOUNCEMENT_PLACE_MAX, "Nazwa dzielnicy jest za długa"),
  description: z
    .string()
    .trim()
    .min(10, "Opis musi mieć co najmniej 10 znaków")
    .max(ANNOUNCEMENT_DESCRIPTION_MAX, `Opis może mieć maksymalnie ${ANNOUNCEMENT_DESCRIPTION_MAX} znaków`),
})
export type Announcement = z.infer<typeof announcementSchema>


// CLIENT -> APPOINTMENTS -> REVIEWS
export const clientReviewSchema = z.object({
  appointmentId: z.string().min(1).max(64),
  rate: z.number().int().min(1, "Wybierz ocenę").max(5, "Wybierz ocenę"),
  title: z.string().trim().max(100, "Tytuł może mieć maksymalnie 100 znaków"),
  comment: z.string().trim().max(1000, "Opinia może mieć maksymalnie 1000 znaków"),
})
// businessId is still accepted so existing callers compile – the server ignores it
export type ClientReviewInput = z.infer<typeof clientReviewSchema> & { businessId?: string }