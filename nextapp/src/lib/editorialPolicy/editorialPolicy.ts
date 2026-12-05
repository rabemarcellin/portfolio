import WhatIDo from "@/src/ui/EditorialPolicy/WhatIDo";
import WhoIAm from "@/src/ui/EditorialPolicy/WhoIAm";
import WhatImWorkingNow from "@/src/ui/EditorialPolicy/WhatImWorkingNow";
import ExtraActivities from "@/src/ui/EditorialPolicy/ExtraActivities";
import WhoCanIHelpYou from "@/src/ui/EditorialPolicy/WhoCanIHelpYou";
import ContactMe from "@/src/ui/EditorialPolicy/ContactMe";
import HowIContributeToEachProject from "@/src/ui/EditorialPolicy/HowIContributeToEachProject";


export const landingPageEditorialPolicy = [
    {
        command: "cat promesse",
        Output: WhatIDo,
        hideCommand: true,
    },
    {
        command: "cat profile",
        Output: WhoIAm,
    },
    {
        command: "cat contributions",
        Output: HowIContributeToEachProject,
    },
    {
        command: "cat maintenant",
        Output: WhatImWorkingNow,
    },
    {
        command: "cat extras",
        Output: ExtraActivities,
    },
    {
        command: "cat services",
        Output: WhoCanIHelpYou,
    },
    {
        command: "cat mail",
        Output: ContactMe,
    },
]