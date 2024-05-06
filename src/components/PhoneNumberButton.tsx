import './phone.css'

interface PhoneNumberButtonProps {
    href: string;
    text: string;
}

export function PhoneNumberButton(props: PhoneNumberButtonProps) {
    return (
        <a href={props.href}
           className="phone"
           target="_blank"
           rel="noopener noreferrer">
            {props.text}
        </a>
    )
}
