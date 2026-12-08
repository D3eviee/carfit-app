import { ProfileContainerWrapper } from "./ProfileContainerWrapper"
import { ProfileSecurityEditButton } from "./ProfileSecurityEditButton"

export const ProfileSecurity = () => {
  return (
    <ProfileContainerWrapper>
      <div className="w-full flex flex-col gap-3">
        <div className="w-full flex justify-end">
          <ProfileSecurityEditButton />
        </div>
        <div className="w-full flex flex-col gap-2 px-2">
          <div className="w-full flex flex-col gap-0.5 text-middle text-[#111]">
            <p className="font-semibold">Hasło</p>
            <p aria-label="Hasło ukryte">************</p>
          </div>
        </div>
      </div>
    </ProfileContainerWrapper>
  )
}