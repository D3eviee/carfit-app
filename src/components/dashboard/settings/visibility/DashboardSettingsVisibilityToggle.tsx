'use client'
import { cn } from "@/utils"
import { useSettingsIsPublicSwitch } from "@/lib/hooks/dashboard/useSettingsIsPublicSwitch"

type DashboardSettingsVisibilityToggleProps = {
  isPublic: boolean
  isDisabled: boolean
  labelledBy?: string
}

export const DashboardSettingsVisibilityToggle = ({ isDisabled, isPublic, labelledBy }: DashboardSettingsVisibilityToggleProps) => {
  const { mutate: setPublic, isPending } = useSettingsIsPublicSwitch()
  const disabled = isDisabled || isPending

  return (
    <label className={cn("relative inline-block h-6.5", disabled ? "cursor-not-allowed opacity-50" : "cursor-pointer")}>
      <input
        type="checkbox"
        role="switch"
        className="sr-only peer"
        aria-labelledby={labelledBy}
        checked={isPublic}
        disabled={disabled}
        onChange={(e) => setPublic(e.target.checked)}
      />
      <span
        aria-hidden
        className={cn(
          "block w-14 h-6 rounded-full transition-colors duration-300 peer-focus-visible:ring-2 peer-focus-visible:ring-[#31D158]/50",
          isPublic ? "bg-[#31D158]" : "bg-gray-300"
        )}
      />
      <span
        aria-hidden
        className={cn(
          "absolute top-0.5 left-0.5 w-5 h-5 rounded-full bg-white shadow-md transform transition-transform duration-300",
          isPublic && "translate-x-8"
        )}
      />
    </label>
  )
}