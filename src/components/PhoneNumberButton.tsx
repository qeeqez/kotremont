interface PhoneNumberButtonProps {
  href: string;
  text: string;
  className?: string;
}

export function PhoneNumberButton(props: PhoneNumberButtonProps) {
  return (
    <a href={props.href}
       className={`hover:underline ${props.className}`}
       target="_blank"
       rel="noopener noreferrer"
    >
      {props.text}
    </a>
  )
}
