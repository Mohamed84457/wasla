// icons
import { BadgeCheck } from "lucide-react";
import { ShieldLock } from "lucide-react";
// components
import FeatureDisplay from "@/app/components/auth/featureDisplay";
import PronsDisplay from "@/app/components/auth/pronsDisplay";
import TeaxialImage from "@/app/components/auth/textalImage";

const LoginPanel = () => {
  return (
    
      <div className=" relative bg-gray min-h-full rounded-lg rounded-tl-none rounded-bl-none p-4 flex flex-col gap-1 ">
        {/* Trust badge */}
        <div className="flex justify-end items-center">
          <FeatureDisplay
            label="The approved unified login portal"
            icon={<BadgeCheck color="#0784cc" />}
          />
        </div>
        {/* Welcome heading */}
        <div>
          <h1 className="text-xl">
            Welcome again in
            <span className="text-primary-color text-2xl ml-1">WASLA</span>{" "}
          </h1>
          <p className="text-sm text-secondary-text p-1 ">
            Your all-in-one platform for discovering services, connecting with
            professionals, negotiating prices, and managing service requests.
            Share updates with your community, report public damage, and follow
            your requests through a simple and transparent experience.
          </p>
        </div>
        {/* main image */}
        <div className="flex items-center justify-center mt-5 ">
          <TeaxialImage
            image="/login.jpg"
            height={300}
            width={500}
            mainText="100% Golden WASLA Guarantee"
            secondryText="Comprehensive solutions, a variety of services, and a smart, easy experience that meets your needs with complete reliability and transparency."
          />
        </div>
        {/* features */}
        <div className="flex gap-1 items-center mt-2 p-2">
          <PronsDisplay
            mainText="Transparent"
            secondaryText="Price agreements"
            mainColor="text-warning-color"
          />
          <PronsDisplay
            mainText="Secure"
            secondaryText="Account access"
            mainColor="text-green-600"
          />
          <PronsDisplay mainText="Trusted" secondaryText="Service providers " />
        </div>
        {/* Security footer */}
        <div className="   bottom-1 flex flex-wrap items-center justify-between gap-3 border-t border-gray-200/70 pt-4">
          <p className="text-xs text-secondary-text">
            WASLA · Your services, connected
          </p>

          <div className="flex items-center gap-2">
            <ShieldLock color="#16a34a" size={17} strokeWidth={2.5} />
            <p className="text-xs text-secondary-text">Your privacy matters</p>
          </div>
        </div>
      </div>
    
  );
};

export default LoginPanel;
