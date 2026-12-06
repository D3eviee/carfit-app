import { DashboardProfileEditDataButton } from "./DashboardProfileEditDataButton"
import { DashboardProfileContainerWrapper } from "./dashoboard-profile-container-wrapper"

type DashboardProfileDataProps = {
  owner: string
  email: string
  phone: string
}

export const DashboardProfileData = ({ owner, email, phone }: DashboardProfileDataProps) => {
  const rows = [
    { label: "Imię i nazwisko", value: owner },
    { label: "Email", value: email },
    { label: "Telefon", value: `+48 ${phone}` },
  ]

  return (
    <DashboardProfileContainerWrapper>
      <div className="w-full flex flex-col gap-3">
        <div className="w-full flex justify-end">
          <DashboardProfileEditDataButton owner={owner} email={email} phone={phone} />
        </div>
        <dl className="w-full flex flex-col gap-2 px-2">
          {rows.map((row, index) => (
            <div key={row.label} className="flex flex-col gap-2">
              {index > 0 && <hr className="w-full border-[0.5px] text-[#D4D4D4]" />}
              <div className="w-full flex flex-col gap-0.5 text-middle text-[#111]">
                <dt className="font-semibold">{row.label}</dt>
                <dd>{row.value}</dd>
              </div>
            </div>
          ))}
        </dl>
      </div>
    </DashboardProfileContainerWrapper>
  )
}