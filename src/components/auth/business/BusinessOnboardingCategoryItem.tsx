import Image from 'next/image';
import carImage from "@/../public/car_image.png"
import { ChevronRight } from 'lucide-react';

type BusinessOnboardingCategoryItemProps = {
  categoryName: string
  onClick: () => void
}

export const BusinessOnboardingCategoryItem = ({ categoryName, onClick }: BusinessOnboardingCategoryItemProps) => {
  return(
    <button 
      type="button"
      onClick={onClick}
      className="w-full px-2 py-3 flex flex-row justify-between items-center rounded-xl hover:cursor-pointer hover:bg-[#F6F7FB] active:scale-95"
    >
      <span className="flex flex-row gap-3 items-center">
        <span className="relative h-12 w-12 flex gap-3 items-center rounded-full overflow-clip">
          <Image src={carImage} alt="" fill sizes="48px" className="object-cover" />
        </span>
        <span className="text-sm text-[#363638]">{categoryName}</span>
      </span>
      <ChevronRight strokeWidth={1} color="#8A8A8A" aria-hidden />
    </button>
  )
}
