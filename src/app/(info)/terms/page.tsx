import { TermsOfServiceContent } from "@/components/legal/TermsOfServiceContent"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Regulamin | CarFit",
  description: "Zasady korzystania z platformy CarFit.",
}

export default function TermsPage() {
  return <TermsOfServiceContent variant="page" />
}