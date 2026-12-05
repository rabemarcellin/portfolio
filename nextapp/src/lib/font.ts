import { Source_Code_Pro, Outfit, Noto_Sans } from "next/font/google";

export const OutfitFont = Outfit({
    subsets: ["latin"],
    weight: "variable",
    variable: "--font-text",
})

// export const ZalandoSansExpandedFont = Zalando_Sans_Expanded({
//     subsets: ["latin"],
//     weight: "variable",
//     variable: "--font-title",
// })

export const SourceCodeProFont = Source_Code_Pro({
    subsets: ["latin"],
    weight: "variable",
    variable: "--font-title",
})