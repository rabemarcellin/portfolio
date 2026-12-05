"use client";

import { TypeAnimation } from "react-type-animation";

type Props = {
    texts: string[];
    className?: string;
    omitDeletionAnimation?: boolean;
    cursor?: boolean;
}
export default function TypingText({ texts, className = "", omitDeletionAnimation = false, cursor = true }: Props) {

    return (
        <TypeAnimation
            sequence={texts.flatMap(text => [text, 1000])}
            wrapper="span"
            speed={5}
            repeat={Infinity}
            className={className}
            omitDeletionAnimation={omitDeletionAnimation}
            cursor={cursor}
        />
    )
}