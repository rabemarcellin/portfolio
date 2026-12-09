import { cn } from "@/src/lib/utils"

type Props = {
    href: string
    text: string
}
const AppLinkButton = ({ href, text }: Props) => {
    return (
        <div className="relative h-10 flex-none">
            <a
                href={href}
                className={
                    cn(
                        // "absolute bottom-0 left-0",
                        "inline-flex border-b-2 border-foreground text-xl",
                        "hover:text-2xl pb-4 transition-all duration-300",
                        "ease-in-out"
                    )
                }
            >
                {text}
            </a>
        </div>
    )
}

export default AppLinkButton