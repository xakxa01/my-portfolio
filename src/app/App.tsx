import CardControllers from "@/features/deck/components/CardControllers.tsx";
import Deck from "@/features/deck/components/Deck.tsx";
import OpenWork from "@/shared/components/ui/OpenWork.tsx";
import Provider from "@/app/providers/Provider.tsx";
import SocialMedia from "@/shared/components/ui/SocialMedia.tsx";
import '@/styles/globals/app.css'

const App = () => {
  const resumeVersion = import.meta.env.VITE_CLOUDINARY_RESUME_VERSION;

  if (window.location.pathname === "/links") {
    window.location.replace("https://xakxa.notion.site/434b2f5a4f4f806f80b0d000f0b02324?v=434b2f5a4f4f802789cb000cbefade40");
    return null;
  }

  if (window.location.pathname === "/resume" && resumeVersion) {
    const resumeUrl = `https://res.cloudinary.com/dsxzqfpza/image/upload/${resumeVersion}/resume.pdf`;
    window.location.replace(resumeUrl);
    return null;
  }

  return (
    <Provider>
      <div className="min-h-screen w-full relative">
        <div
          className="absolute inset-0 z-0"
          style={{
            background: "radial-gradient(125% 125% at 50% 100%, #000000 40%, #010133 100%)",
          }}
        />

        <div className="app__container">

          <div className="app__left">
            <OpenWork />
          </div>

          <div className="app__middle">
            <CardControllers />
            <Deck />
          </div>

          <div className="app__right">
            <SocialMedia />
          </div>

        </div>
      </div>
    </Provider >
  );
};

export default App;
