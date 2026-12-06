'use client'
import { useModalStore } from "@/lib/store"
import { OnboardingClientPolicyModal } from "@/components/modals/OnboardingClientPolicyModal"
import { AuthSwitchLink } from "../AuthSwitchLink"

export const ClientOnboardingPolicy = () => {
  const openModal = useModalStore((store) => store.openModal)

  return (
    <div className="flex flex-col gap-8">
      <p className="text-xs text-[#333] text-pretty font-extralight tracking-wide">
        Klikając <b>Utwórz konto</b> potwierdzasz, że przeczytałeś, rozumiesz i zgadzasz się z naszą{" "}
        <button
          type="button"
          onClick={() => openModal(<OnboardingClientPolicyModal />)}
          className="text-xs font-normal text-[#333] hover:cursor-pointer hover:text-black"
        >
          Polityką i regulaminem
        </button>
      </p>

      <AuthSwitchLink question="Masz już konto?" href="/sign-in" label="Zaloguj" />
    </div>
  )
}