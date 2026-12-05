import { AppProvider } from "./context/App/AppProvider";
import LandingPage from "@/src/components/LandingPage/LandingPage";

export default function Home() {
  return (
    <AppProvider>
     <LandingPage />
    </AppProvider>
  );
}
