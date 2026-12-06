import { useBusinessOnboardingStore } from '@/lib/store';
import { BusinessOnboardingCategoryItem } from './BusinessOnboardingCategoryItem';
import { SERVICES_CATEGORIES } from '@/lib/constants/search';

export const BusinessOnboardingCategory = ({ onNextStepFn }: { onNextStepFn: () => void }) => {
  const setBusinessOnboardingData = useBusinessOnboardingStore((store) => store.setBusinessOnboardingData)

  const handleChoosingCategory = (businessCategory: string) => {
    setBusinessOnboardingData({ businessCategory })
    onNextStepFn()
  }

  return(
     <div className="w-full flex flex-col gap-3">
      <p className="text-sm text-main-black font-light">Kategoria</p>
      <div className="flex flex-col overflow-scroll sm:max-h-[330px]">
        {SERVICES_CATEGORIES.map((category) => 
          <BusinessOnboardingCategoryItem 
            key={category.name} 
            categoryName={category.name} 
            onClick={() => handleChoosingCategory(category.name)}
          /> 
        )}
      </div>
    </div>    
  )
}