import Image, { type StaticImageData } from "next/image"

type AuthSideImageProps = {
  src: StaticImageData
  alt?: string
}

export const AuthSideImage = ({ src, alt = "" }: AuthSideImageProps) => {
  return (
    <div className="relative w-full h-full hidden lg:block">
      <Image src={src} alt={alt} fill sizes="50vw" placeholder="blur" className="object-cover" />
    </div>
  )
}