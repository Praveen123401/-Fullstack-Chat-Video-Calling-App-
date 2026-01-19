import { Shield, CheckCircle2, Mail, Star, Award, Phone, Cake, Briefcase, Heart } from "lucide-react";
import { useMemo } from "react";

const ProfileCompleteness = ({ user }) => {
  const calculateCompleteness = useMemo(() => {
    if (!user) return { percentage: 0, items: [] };

    const items = [
      {
        label: "Email Verified",
        completed: user.isEmailVerified,
        icon: Mail,
        color: "text-blue-500",
      },
      {
        label: "Profile Picture",
        completed: user.profilePic && user.profilePic !== "",
        icon: Award,
        color: "text-purple-500",
      },
      {
        label: "Bio Added",
        completed: user.bio && user.bio.length > 10,
        icon: Star,
        color: "text-yellow-500",
      },
      {
        label: "Location Set",
        completed: user.location && user.location !== "",
        icon: CheckCircle2,
        color: "text-green-500",
      },
      {
        label: "Languages Set",
        completed: user.nativeLanguage && user.learningLanguage,
        icon: CheckCircle2,
        color: "text-green-500",
      },
      {
        label: "Phone Number",
        completed: user.phoneNumber && user.phoneNumber !== "",
        icon: Phone,
        color: "text-indigo-500",
      },
      {
        label: "Gender Set",
        completed: user.gender && user.gender !== "",
        icon: CheckCircle2,
        color: "text-teal-500",
      },
      {
        label: "Age Provided",
        completed: user.age && user.age > 0,
        icon: Cake,
        color: "text-pink-500",
      },
      {
        label: "Occupation Added",
        completed: user.occupation && user.occupation !== "",
        icon: Briefcase,
        color: "text-orange-500",
      },
      {
        label: "Interests Shared",
        completed: user.interests && user.interests.length > 0,
        icon: Heart,
        color: "text-red-500",
      },
    ];

    const completed = items.filter((item) => item.completed).length;
    const percentage = Math.round((completed / items.length) * 100);

    return { percentage, items, completed, total: items.length };
  }, [user]);

  if (!user) return null;

  const { percentage, items, completed, total } = calculateCompleteness;

  const getColorClass = (percentage) => {
    if (percentage >= 80) return "text-success";
    if (percentage >= 50) return "text-warning";
    return "text-error";
  };

  return (
    <div className="card bg-base-200 shadow-lg border border-base-300">
      <div className="card-body p-4">
        <div className="flex items-center justify-between mb-3">
          <h3 className="font-semibold text-base flex items-center gap-2">
            <Shield className="w-5 h-5 text-primary" />
            Profile Completeness
          </h3>
          <div className={`text-2xl font-bold ${getColorClass(percentage)}`}>
            {percentage}%
          </div>
        </div>

        {/* Progress Bar */}
        <div className="w-full bg-base-300 rounded-full h-3 mb-4">
          <div
            className={`h-3 rounded-full transition-all duration-500 ${
              percentage >= 80
                ? "bg-success"
                : percentage >= 50
                ? "bg-warning"
                : "bg-error"
            }`}
            style={{ width: `${percentage}%` }}
          />
        </div>

        <div className="text-sm text-base-content/70 mb-3">
          {completed} of {total} tasks completed
        </div>

        {/* Checklist */}
        <div className="space-y-2">
          {items.map((item, index) => {
            const Icon = item.icon;
            return (
              <div
                key={index}
                className={`flex items-center gap-2 p-2 rounded-lg transition-all ${
                  item.completed ? "bg-success/10" : "bg-base-300"
                }`}
              >
                <Icon
                  className={`w-4 h-4 ${
                    item.completed ? item.color : "text-base-content/40"
                  }`}
                />
                <span
                  className={`text-sm ${
                    item.completed
                      ? "text-base-content font-medium"
                      : "text-base-content/60"
                  }`}
                >
                  {item.label}
                </span>
                {item.completed && (
                  <CheckCircle2 className="w-4 h-4 text-success ml-auto" />
                )}
              </div>
            );
          })}
        </div>

        {percentage < 100 && (
          <div className="mt-4 p-3 bg-info/10 rounded-lg border border-info/20">
            <p className="text-sm text-info font-medium">
              💡 Complete your profile to increase trust and connect with more people!
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProfileCompleteness;
