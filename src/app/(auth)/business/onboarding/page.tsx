import type { Metadata } from "next"
import { ButtonBack } from "@/components/buttons/ButtonBack"
import { BusinessOnboardingForm } from "@/components/auth/business/BusinessOnboardingForm"
import { AuthSideImage } from "@/components/auth/AuthSideImage"
import businessOnboardingImage from "@/../public/login_image.jpg"

export const metadata: Metadata = {
  title: "CarFit | Załóż konto dla biznesu",
}

export default function BusinessOnboardingPage() {
  return (
    <div className="w-full h-full flex flex-row overflow-hidden">
      {/* Scrolls when the form is taller than the screen */}
      <div className="w-full h-full overflow-y-auto">
        {/* At least screen-high → centres the form; grows instead of cutting it off */}
        <div className="w-full min-h-full flex flex-col items-center justify-center py-8">
          <BusinessOnboardingForm />
        </div>
      </div>

      <div className="absolute z-10 top-4 left-4 sm:top-8 sm:left-8 lg:top-10 lg:left-10">
        <ButtonBack href="/business" />
      </div>

      <AuthSideImage src={businessOnboardingImage} />
    </div>
  )
}