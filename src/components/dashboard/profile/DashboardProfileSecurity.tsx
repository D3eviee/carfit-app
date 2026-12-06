import { DashboardProfileSecurityEditButton } from "./DashboardProfileSecurityEditButton"
import { DashboardProfileContainerWrapper } from "./dashoboard-profile-container-wrapper"

export const DashboardProfileSecurity = () => {
  return (
    <DashboardProfileContainerWrapper>
      <div className="w-full flex flex-col gap-3">
        <div className="w-full flex justify-end">
          <DashboardProfileSecurityEditButton />
        </div>
        <dl className="w-full flex flex-col gap-2 px-2">
          <div className="w-full flex flex-col gap-0.5 text-middle text-[#111]">
            <dt className="font-semibold">Hasło</dt>
            <dd aria-label="Hasło ukryte">************</dd>
          </div>
        </dl>
      </div>
    </DashboardProfileContainerWrapper>
  )
}