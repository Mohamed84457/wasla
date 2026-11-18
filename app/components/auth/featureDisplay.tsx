import { ReactNode } from "react";

const  FeatureDisplay = ({
  label,
  icon,
}: {
  label: string;
  icon: ReactNode;
}) => {
  return (
    <div className="bg-background hover:bg-gray-100 transition-all duration-150 flex items-center gap-1 rounded-full py-2 px-3 ">
      <span className="text-primary-color ">{label}</span>
      {icon && icon}
    </div>
  );
};
export default FeatureDisplay;
