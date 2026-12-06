import Link from "next/link"

type AuthSwitchLinkProps = {
  question: string
  href: string
  label: string
}

export const AuthSwitchLink = ({ question, href, label }: AuthSwitchLinkProps) => {
    return (
        <p className="text-center text-[#333] text-sm font-light">
            {question}{" "}
            <Link href={href} className="text-[#007AFF] font-semibold">{label}</Link>
        </p>
    )
}