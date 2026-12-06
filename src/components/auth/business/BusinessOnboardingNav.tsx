import { ArrowLeft } from "lucide-react";

export const BusinessOnboardingNav = ({ prevStepFn }: { prevStepFn: () => void }) => {
  return (
    <div className="w-full">
      <button
        type="button"
        aria-label="Poprzedni krok"
        onClick={prevStepFn}
        className="h-fit w-fit p-2 bg-[#F6F7FB] rounded-xl hover:bg-[#E5E6EA] hover:cursor-pointer"
      >
        <ArrowLeft color="#333" size={20} />
      </button>
    </div>
  )
}