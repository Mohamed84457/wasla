import { CheckCircle2 } from "lucide-react";

export default function SecurityItem({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  return (
    <div className="flex items-start gap-3">
      <CheckCircle2 size={18} className="mt-0.5 shrink-0 text-green-500" />

      <div>
        <h3 className="text-sm font-medium text-primary-text">{title}</h3>
        <p className="mt-1 text-xs leading-5 text-secondary-text">
          {description}
        </p>
      </div>
    </div>
  );
}