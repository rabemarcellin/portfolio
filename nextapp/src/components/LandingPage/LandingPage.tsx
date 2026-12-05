import LandingPageNavbar from "@/src/components/LandingPage/layout/Navbar";
import { landingPageEditorialPolicy } from "@/src/lib/editorialPolicy/editorialPolicy";
import HeadLinePrompt from "@/src/ui/components/custom/commandLine/HeadlineCommand";

const LandingPage = () => {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <LandingPageNavbar />
      <div className="max-w-4xl mx-auto px-4">
        {landingPageEditorialPolicy.map((policy) => (
          <div key={policy.command} className="my-10 md:my-16">
            {!policy.hideCommand && <HeadLinePrompt command={policy.command} />}
            <policy.Output />
          </div>
        ))}
      </div>
    </div>
  );
};

export default LandingPage;
