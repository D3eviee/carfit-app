'use client'

import { signInBusiness } from "@/actions/auth/business/login/actions"
import { BusinessSwitchForm } from "./BusinessSwitchForm"
import { LoginForm } from "../LoginForm"

export const BusinessLoginForm = () => (
  <LoginForm
    subtitle="Zaloguj się do konta biznesowego i zarządzaj swoim serwisem"
    signIn={signInBusiness}
    redirectTo="/dashboard"
    footer={<BusinessSwitchForm />}
  />
)