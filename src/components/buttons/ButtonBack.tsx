"use client"
import Link from "next/link"
import { ChevronLeft } from "lucide-react"

const buttonBackClass = "w-fit block bg-[#F2F2F7]/30 backdrop-blur-xs ring-1 ring-white shadow-sm rounded-full inset-shadow-glass p-2 cursor-pointer hover:bg-[#FAFAFA]/30 hover:scale-105 active:scale-95 transition duration-75 ease-in"

type ButtonBackProps = {
  href?: string
  onBackFn?: () => void
}

// With href → link (navigation), without → button (e.g. previous step)
export const ButtonBack = ({ href, onBackFn }: ButtonBackProps) => {
  const icon = <ChevronLeft color="#191919" size={25} strokeWidth={1.5} />

  if (href) {
    return (
      <Link href={href} aria-label="Wstecz" className={buttonBackClass}>
        {icon}
      </Link>
    )
  }

  return (
    <button type="button" aria-label="Wstecz" onClick={onBackFn} className={buttonBackClass}>
      {icon}
    </button>
  )
}