'use client'
import { signInUser } from "@/actions/auth/client/login/actions"
import { LoginForm } from "../LoginForm"
import { AuthSwitchLink } from "../AuthSwitchLink"

export const ClientLoginForm = () => (
    <LoginForm
        subtitle="Witamy ponownie"
        signIn={signInUser}
        redirectTo="/"
        footer={<AuthSwitchLink question="Nie masz konta?" href="/onboarding" label="Utwórz" />}
    />
)
