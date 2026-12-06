import type { Metadata } from "next"
import { redirect } from "next/navigation"
import { businessAuth } from "@/lib/auth"
import { ButtonBack } from "@/components/buttons/ButtonBack"
import { BusinessLoginForm } from "@/components/auth/business/BusinessLoginForm"
import businessSignInImage from "@/../public/login_image.jpg"
import { AuthSideImage } from "@/components/auth/AuthSideImage"

export const metadata: Metadata = {
  title: "CarFit | Logowanie dla biznesu",
}

export default async function BusinessSignInPage() {
  const auth = await businessAuth()
  if (auth.success) redirect("/dashboard")

  return (
    <div className="w-full h-full flex flex-row overflow-hidden">
      <div className="w-full h-full overflow-y-auto">
        <div className="w-full min-h-full flex flex-col items-center justify-center py-8">
          <BusinessLoginForm />
        </div>
      </div>

      <div className="absolute z-10 top-4 left-4 sm:top-8 sm:left-8 lg:top-10 lg:left-10">
        <ButtonBack href="/business" />
      </div>

      <AuthSideImage src={businessSignInImage} />
    </div>
  )
}