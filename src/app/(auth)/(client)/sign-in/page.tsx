'use client'
import { ButtonBack } from "@/components/buttons/ButtonBack";
import { AuthSideImage } from "@/components/auth/AuthSideImage";
import clientOnboardingImage from "@/../public/login_image.jpg"
import { ClientLoginForm } from "@/components/auth/client/ClientLoginForm";

export default function ClientSignIn() {
  return (
    <div className="w-full h-full flex flex-row overflow-hidden">
      <div className="w-full flex flex-col justify-center items-center">
        <div className="absolute top-4 left-4 sm:top-8 sm:left-8 lg:top-10 lg:left-10">
          <ButtonBack href="/"/> 
        </div>
        <ClientLoginForm/>
      </div>
      <AuthSideImage src={clientOnboardingImage} />
    </div>
  )
}