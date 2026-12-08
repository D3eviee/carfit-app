import { ProfileContainerWrapper } from "./ProfileContainerWrapper"
import { ClientProfile } from "@/actions/client/profile/actions"
import { ProfileEditDataButton } from "./ProfileEditDataButton"

export const ProfileData = ({ userData }: { userData: ClientProfile }) => {
  const { email, name, phone } = userData

  return (
    <ProfileContainerWrapper>
      <div className="w-full flex flex-col gap-3">
        <div className="w-full flex justify-end">
          <ProfileEditDataButton userData={userData} />
        </div>
        <div className="w-full flex flex-col gap-2 px-2">
          <div className="w-full flex flex-col gap-0.5 text-middle text-[#111]">
            <p className="font-semibold">Imię i nazwisko</p>
            <p>{name}</p>
          </div>
          <hr className="w-full border-[0.5px] text-[#D4D4D4]" />
          <div className="w-full flex flex-col gap-0.5 text-middle text-[#111]">
            <p className="font-semibold">Email</p>
            <p className="break-all">{email}</p>
          </div>
          <hr className="w-full border-[0.5px] text-[#D4D4D4]" />
          <div className="w-full flex flex-col gap-0.5 text-middle text-[#111]">
            <p className="font-semibold">Telefon</p>
            <p>+48 {phone}</p>
          </div>
        </div>
      </div>
    </ProfileContainerWrapper>
  )
}