import { PrivacyPolicyContent } from "@/components/legal/PrivacyPolicyContent"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Polityka prywatności | CarFit",
  description: "Zasady przetwarzania danych osobowych użytkowników serwisu CarFit.",
}

export default function PolicyPage() {
  return <PrivacyPolicyContent variant="page" />
}