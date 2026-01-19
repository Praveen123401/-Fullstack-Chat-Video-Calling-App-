import { CheckCircle2, ShieldCheck } from "lucide-react";

const VerifiedBadge = ({ isVerified, size = "sm" }) => {
  if (!isVerified) return null;

  const sizeClasses = {
    xs: "w-3 h-3",
    sm: "w-4 h-4",
    md: "w-5 h-5",
    lg: "w-6 h-6",
  };

  return (
    <div className="inline-flex items-center gap-1 tooltip tooltip-right" data-tip="Verified Profile">
      <ShieldCheck
        className={`${sizeClasses[size]} text-blue-500 fill-blue-500`}
        strokeWidth={2}
      />
    </div>
  );
};

export default VerifiedBadge;
