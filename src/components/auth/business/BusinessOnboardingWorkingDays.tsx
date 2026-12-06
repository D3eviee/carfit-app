import { useTransition } from "react"
import { useWorkingDays, useBusinessOnboardingStore, useToastStore } from "@/lib/store";
import { useRouter } from "next/navigation";
import { AuthSubmitButton } from "../AuthSubmitButton";
import { BusinessOnboardingWorkingDaysItem } from "./BusinessOnboardingWorkingDaysItem";
import { createBusinessAccount } from "@/actions/auth/business/onboarding/actions";

export const BusinessOnboardingWorkingDays = () => {
  const router = useRouter()
  const showToast = useToastStore((store) => store.showToast)
  const workingDays = useWorkingDays((store) => store.days)
  const resetDays = useWorkingDays((store) => store.resetDays)
  const resetData = useBusinessOnboardingStore((store) => store.resetData)
  const [isPending, startTransition] = useTransition()
  
  const finishOnboarding = (path: string) => {
    resetData()
    resetDays()
    router.replace(path)
    router.refresh()
  }

  const handleCreateAccount = () => {
    startTransition(async () => {
      const { setBusinessOnboardingData, resetData: _reset, ...onboardingData } = useBusinessOnboardingStore.getState()
      
      try {
        const result = await createBusinessAccount(onboardingData, workingDays)

        if (result.success) {
          showToast(result.message, "success")
          finishOnboarding("/dashboard")
          return
        }

        showToast(result.message, "error")
        if (result.code === "SESSION_FAILED") finishOnboarding("/business/sign-in")
      } catch {
        showToast("Nie udało się połączyć z serwerem. Spróbuj ponownie", "error")
      }
    })
  }

  return (   
    <div className="w-full flex flex-col gap-6">
      <div className="w-full flex flex-col gap-2">
        {workingDays.map((day) => ( <BusinessOnboardingWorkingDaysItem key={day.dayOfWeek} day={day} /> ))}
      </div>
      <AuthSubmitButton type="button" label="Załóż konto" isLoading={isPending} onClick={handleCreateAccount} />
    </div>
  )
}