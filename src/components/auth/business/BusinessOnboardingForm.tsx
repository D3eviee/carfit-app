"use client"

import { useState } from "react"
import { BusinessOnboardingNav } from "./BusinessOnboardingNav"
import { BusinessOnboardingFormHeader } from "./BusinessOnboardingFormHeader"
import { BusinessOnboardingEmail } from "./BusinessOnboardingEmail"
import { BusinessOnboardingCategory } from "./BusinessOnboardingCategory"
import { BusinessOnboardingInformation } from "./BusinessOnboardingInformation"
import { BusinessOnboardingAdress } from "./BusinessOnboardingAdress"
import { BusinessOnboardingAbout } from "./BusinessOnboardingAbout"
import { BusinessOnboardingWorkingDays } from "./BusinessOnboardingWorkingDays"

const LAST_STEP = 5

export const BusinessOnboardingForm = () => {
  const [activePage, setActivePage] = useState(0)
  const handleNextStep = () => setActivePage((page) => Math.min(page + 1, LAST_STEP))
  const handlePreviousStep = () => setActivePage((page) => Math.max(page - 1, 0))

  return (
    <div className="w-full flex flex-col items-center justify-center px-8 gap-8 sm:w-[430px] sm:border-[0.5px] sm:border-[#D4D4D4] sm:py-12 sm:px-10 sm:h-fit sm:rounded-4xl sm:shadow-lg">
      {activePage !== 0 && <BusinessOnboardingNav prevStepFn={handlePreviousStep} />}
      <BusinessOnboardingFormHeader formPage={activePage} />

      {activePage === 0 && <BusinessOnboardingEmail onNextStepFn={handleNextStep} />}
      {activePage === 1 && <BusinessOnboardingCategory onNextStepFn={handleNextStep} />}
      {activePage === 2 && <BusinessOnboardingInformation onNextStepFn={handleNextStep} />}
      {activePage === 3 && <BusinessOnboardingAdress onNextStepFn={handleNextStep} />}
      {activePage === 4 && <BusinessOnboardingAbout onNextStepFn={handleNextStep} />}
      {activePage === 5 && <BusinessOnboardingWorkingDays />}
    </div>
  )
}