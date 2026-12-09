import { create } from "zustand"
import { ReactNode } from "react"
import { addMonths, subMonths } from "date-fns"
import { v4 as uuidv4 } from "uuid"
import { BusinessOnboardingSchema } from "./schema"
import { WorkingDay } from "./types"

// BUSINESS ONBOARDING
type BusinessOnboardingData = Partial<BusinessOnboardingSchema>

const EMPTY_BUSINESS_ONBOARDING: BusinessOnboardingData = {
  email: "",
  password: "",
  repeatedPassword: "",
  businessCategory: "",
  businessName: "",
  businessOwner: "",
  businessPhone: "",
  businessTown: "",
  businessZipcode: "",
  businessDistrict: "",
  businessStreet: "",
  businessDescription: "",
}

export type BusinessOnboardingStore = BusinessOnboardingData & {
  setBusinessOnboardingData: (data: BusinessOnboardingData) => void
  resetData: () => void
}

export const useBusinessOnboardingStore = create<BusinessOnboardingStore>()((set) => ({
  ...EMPTY_BUSINESS_ONBOARDING,
  setBusinessOnboardingData: (data) => set(data),
  resetData: () => set(EMPTY_BUSINESS_ONBOARDING),
}))

// WORKING DAYS (onboarding)
const DEFAULT_WORKING_DAYS: WorkingDay[] = [
  { isOpen: true, dayOfWeek: "Poniedziałek", open: "07:00", close: "18:00" },
  { isOpen: true, dayOfWeek: "Wtorek", open: "07:00", close: "18:00" },
  { isOpen: true, dayOfWeek: "Środa", open: "07:00", close: "18:00" },
  { isOpen: true, dayOfWeek: "Czwartek", open: "07:00", close: "18:00" },
  { isOpen: true, dayOfWeek: "Piątek", open: "07:00", close: "18:00" },
  { isOpen: false, dayOfWeek: "Sobota", open: "07:00", close: "18:00" },
  { isOpen: false, dayOfWeek: "Niedziela", open: "07:00", close: "18:00" },
]

type WorkingDaysStore = {
  days: WorkingDay[]
  updateIsOpen: (dayName: string, value: boolean) => void
  updateWorkingHours: (dayName: string, open: string, close: string) => void
  resetDays: () => void
}

export const useWorkingDays = create<WorkingDaysStore>()((set) => ({
  days: DEFAULT_WORKING_DAYS,
  updateIsOpen: (dayName, value) =>
    set((state) => ({ days: state.days.map((day) => (day.dayOfWeek === dayName ? { ...day, isOpen: value } : day)) })),
  updateWorkingHours: (dayName, open, close) =>
    set((state) => ({ days: state.days.map((day) => (day.dayOfWeek === dayName ? { ...day, open, close } : day)) })),
  resetDays: () => set({ days: DEFAULT_WORKING_DAYS }),
}))

// CLIENT BOOKING → calendar
type CalendarStore = {
  todayDate: Date
  activeDate: Date
  selectedDate: Date | null
  setSelectedDate: (day: Date) => void
  setNextActiveMonth: (date: Date) => void
  setPreviousActiveMonth: (date: Date) => void
  resetCalendarStore: () => void
}

export const useCalendarStore = create<CalendarStore>((set) => ({
  todayDate: new Date(),
  activeDate: new Date(),
  selectedDate: new Date(),
  setSelectedDate: (day) => set({ selectedDate: day }),
  setNextActiveMonth: (date) => set({ activeDate: addMonths(date, 1), selectedDate: null }),
  setPreviousActiveMonth: (date) => set({ activeDate: subMonths(date, 1), selectedDate: null }),
  resetCalendarStore: () => set({ todayDate: new Date(), activeDate: new Date(), selectedDate: new Date() }),
}))

// CLIENT BOOKING → appointment
type AppointmentStore = {
  clientMessage: string
  clientCar: string
  appointmentTime: Date | null
  selectedServices: string[]
  setAppointmentTime: (time: Date | null) => void
  setClientMessage: (text: string) => void
  setClientCar: (text: string) => void
  setSelectedServices: (serviceIds: string[]) => void
  toggleSelectedService: (serviceId: string) => void
  resetSelectedServices: () => void
  resetAppointmentTime: () => void
  resetClientMessage: () => void
  resetBooking: () => void
}

export const useAppointmentStore = create<AppointmentStore>((set) => ({
  selectedServices: [],
  clientMessage: "",
  clientCar: "",
  appointmentTime: null,
  setAppointmentTime: (time) => set({ appointmentTime: time }),
  setClientMessage: (text) => set({ clientMessage: text }),
  setClientCar: (car) => set({ clientCar: car }),
  setSelectedServices: (serviceIds) => set({ selectedServices: serviceIds }),
  // already selected → remove, otherwise add
  toggleSelectedService: (serviceId) =>
    set((state) => ({
      selectedServices: state.selectedServices.includes(serviceId)
        ? state.selectedServices.filter((id) => id !== serviceId)
        : [...state.selectedServices, serviceId],
    })),
  resetSelectedServices: () => set({ selectedServices: [] }),
  resetAppointmentTime: () => set({ appointmentTime: null }),
  resetClientMessage: () => set({ clientMessage: "" }),
  resetBooking: () => set({ selectedServices: [], appointmentTime: null, clientMessage: "", clientCar: "" }),
}))

// DASHBOARD CALENDAR → desktop view type
type DashboardCalendarTypeStore = {
  calendarType: string
  setCalendarType: (calendarType: string) => void
}

export const useBusinessCalendarNavigationStore = create<DashboardCalendarTypeStore>((set) => ({
  calendarType: "week",
  setCalendarType: (calendarType) => set({ calendarType }),
}))

// DASHBOARD CALENDAR → mobile view type
type DashboardMobileCalendarTypeStore = {
  mobileCalendarType: string
  setMobileCalendarType: (calendarType: string) => void
}

export const useDashboardMobileCalendarTypeStore = create<DashboardMobileCalendarTypeStore>((set) => ({
  mobileCalendarType: "list",
  setMobileCalendarType: (mobileCalendarType) => set({ mobileCalendarType }),
}))

// DASHBOARD CALENDAR → small calendar
type BusinessSmallCallendarStore = {
  activeDay: Date
  setActiveDay: (day: Date) => void
}

export const useBusinessSmallCallendarStore = create<BusinessSmallCallendarStore>((set) => ({
  activeDay: new Date(),
  setActiveDay: (activeDay) => set({ activeDay }),
}))

// DASHBOARD SETTINGS → editing working hours
type SettingsEditingWorkingHoursStore = {
  days: WorkingDay[]
  setDays: (days: WorkingDay[]) => void
  toggleIsOpen: (dayName: string) => void
  updateOpenHour: (dayName: string, value: string) => void
  updateCloseHour: (dayName: string, value: string) => void
}

export const useSettingsEditingWorkingHours = create<SettingsEditingWorkingHoursStore>()((set) => ({
  days: [],
  setDays: (days) => set({ days }),
  toggleIsOpen: (dayName) =>
    set((state) => ({ days: state.days.map((day) => (day.dayOfWeek === dayName ? { ...day, isOpen: !day.isOpen } : day)) })),
  updateOpenHour: (dayName, value) =>
    set((state) => ({ days: state.days.map((day) => (day.dayOfWeek === dayName ? { ...day, open: value } : day)) })),
  updateCloseHour: (dayName, value) =>
    set((state) => ({ days: state.days.map((day) => (day.dayOfWeek === dayName ? { ...day, close: value } : day)) })),
}))

// MODAL (stack – a modal can open another on top)
type ModalState = {
  stack: ReactNode[]
  openModal: (element: ReactNode) => void
  closeModal: () => void
}

export const useModalStore = create<ModalState>((set, get) => ({
  stack: [],
  openModal: (element) => {
    document.body.style.overflow = "hidden"
    set((state) => ({ stack: [...state.stack, element] }))
  },
  closeModal: () => {
    const wasLast = get().stack.length <= 1
    set((state) => ({ stack: state.stack.slice(0, -1) }))
    if (wasLast && !useMobileNavigationStore.getState().menu) document.body.style.overflow = ""
  },
}))

// TOAST
type ToastType = "success" | "error" | "info" | "warning"
type Toast = { id: string; message: string; type: ToastType }

type ToastStore = {
  toasts: Toast[]
  showToast: (message: string, type?: ToastType) => void
  removeToast: (id: string) => void
}

export const useToastStore = create<ToastStore>((set) => ({
  toasts: [],
  showToast: (message, type = "info") => {
    const id = uuidv4()
    set((state) => ({ toasts: [...state.toasts, { id, message, type }] }))
    // auto-hide after 4s
    setTimeout(() => set((state) => ({ toasts: state.toasts.filter((t) => t.id !== id) })), 4000)
  },
  removeToast: (id) => set((state) => ({ toasts: state.toasts.filter((t) => t.id !== id) })),
}))

// MOBILE NAVIGATION
type MobileNavigationStore = {
  menu: ReactNode
  openMenu: (element: ReactNode) => void
  closeMenu: () => void
}

export const useMobileNavigationStore = create<MobileNavigationStore>((set) => ({
  menu: null,
  openMenu: (element) => {
    document.body.style.overflow = "hidden"
    set({ menu: element })
  },
  closeMenu: () => {
    set({ menu: null })
    if (useModalStore.getState().stack.length === 0) document.body.style.overflow = ""
  },
}))

// DASHBOARD SIDEBAR
type DashboardSidebar = {
  isMenuOpen: boolean
  toggleMenu: () => void
}

export const useDashboardSidebar = create<DashboardSidebar>((set) => ({
  isMenuOpen: true,
  toggleMenu: () => set((state) => ({ isMenuOpen: !state.isMenuOpen })),
}))

// DASHBOARD LISTINGS – keeps only WHICH listing is open; data always comes from the query
type ActiveListingState = {
  activeListingId: string | null
  isEditing: boolean
  selectListing: (id: string) => void
  setIsEditing: (isEditing: boolean) => void
}

export const useActiveListingStore = create<ActiveListingState>((set) => ({
  activeListingId: null,
  isEditing: false,
  // switching listing always leaves edit mode
  selectListing: (id) => set({ activeListingId: id, isEditing: false }),
  setIsEditing: (isEditing) => set({ isEditing }),
}))