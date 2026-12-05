"use client"

import { useEffect, useMemo, useState } from "react";
import IDE from "@/src/components/LandingPage/Skills/IDE";
import { CodeDemo } from "@/src/lib/api/type";



type Props = {
    codeDemos: CodeDemo[];
}

const DemoCarousel = ({codeDemos}: Props) => {
    const [currentDemo, setCurrentDemo] = useState<number>(0);

    const demo = useMemo(() => {
        return codeDemos[currentDemo]
      }, [currentDemo]);
    
      useEffect(() => {
        setTimeout(() => {
          setCurrentDemo(currentDemo + 1 == codeDemos.length ? 0 : currentDemo + 1);
        }, 30000);
      }, [demo]);
    
  return (
    demo && (
        <div className=" max-w-5xl px-4 overflow-hidden transition duration-500 mx-auto">
          <h6 className="md:text-lg my-4 font-medium mb-2 md:my-8 underline">{"feature-examples"}</h6>
          <div className="m-4 text-center">
            
                <h1 className="text-base! md:text-lg! font-medium! text-muted-foreground">
                  {demo.title}
                </h1>
                
          </div>

          <div className="overflow-hidden mt-10">
              <IDE code={demo.code}  />
            </div>
        </div>
    )  
)
}

export default DemoCarousel