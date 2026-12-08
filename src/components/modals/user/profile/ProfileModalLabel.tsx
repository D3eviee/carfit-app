interface UserProfileModalLabelProps extends React.LabelHTMLAttributes<HTMLLabelElement> {
  labelText: string
}

export const ProfileModalLabel = ({ labelText, ...props }: UserProfileModalLabelProps) => {
  return (
    <label {...props} className="text-main-black text-sm pl-1.5 font-medium leading-none">
      {labelText}
    </label>
  )
}