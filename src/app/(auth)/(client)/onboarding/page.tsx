import type { Metadata } from "next"
import { redirect } from "next/navigation"
import { userAuth } from "@/lib/auth"
import { ButtonBack } from "@/components/buttons/ButtonBack"
import clientOnboardingImage from "@/../public/login_image.jpg"
import { AuthSideImage } from "@/components/auth/AuthSideImage"
import { ClientOnboardingForm } from "@/components/auth/client/ClientOnboardingForm"

export const metadata: Metadata = {
  title: "CarFit | Załóż konto",
}

export default async function ClientOnboardingPage() {
  const auth = await userAuth()
  if (auth.success) redirect("/")

  return (
    <div className="w-full h-full flex flex-row overflow-hidden">
      <div className="w-full h-full overflow-y-auto">
        <div className="w-full min-h-full flex flex-col items-center justify-center py-8">
          <ClientOnboardingForm/>
        </div>
      </div>

      <div className="absolute z-10 top-4 left-4 sm:top-8 sm:left-8 lg:top-10 lg:left-10">
        <ButtonBack href="/" />
      </div>

      <AuthSideImage src={clientOnboardingImage} />
    </div>
  )
}