'use client'

import { useModalStore } from "@/lib/store"
import { ButtonBack } from "../buttons/ButtonBack"
import { PrivacyPolicyContent } from "../legal/PrivacyPolicyContent"
import { TermsOfServiceContent } from "../legal/TermsOfServiceContent"

export const OnboardingClientPolicyModal = () => {
  const closeModal = useModalStore((store) => store.closeModal)
  
  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Polityka prywatności i regulamin"
      className="w-full h-full flex flex-col gap-5 bg-white sm:max-w-[600px] sm:max-h-3/4 sm:h-fit sm:pb-10 sm:rounded-4xl sm:inset-shadow-glass sm:shadow-xs sm:ring sm:ring-[#D4D4D4]"
    >
      <div className="w-full px-8 py-8">
        <ButtonBack onBackFn={closeModal} />
      </div>

      <div className="px-6 flex flex-col gap-8 overflow-scroll">
        <PrivacyPolicyContent variant="modal" />
        <TermsOfServiceContent variant="modal" />
      </div>
    </div>
  )
}