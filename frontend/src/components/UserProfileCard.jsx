import { Phone, Mail, MapPin, Cake, Briefcase, Heart, Globe, Award, Calendar, User } from "lucide-react";
import VerifiedBadge from "./VerifiedBadge";
import { LANGUAGE_TO_FLAG } from "../constants";

const UserProfileCard = ({ user }) => {
  if (!user) return null;

  const getLanguageFlag = (language) => {
    if (!language) return null;
    const langLower = language.toLowerCase();
    const countryCode = LANGUAGE_TO_FLAG[langLower];
    if (countryCode) {
      return (
        <img
          src={`https://flagcdn.com/24x18/${countryCode}.png`}
          alt={`${langLower} flag`}
          className="h-4 mr-1.5 inline-block"
        />
      );
    }
    return null;
  };

  return (
    <div className="card bg-base-200 shadow-xl border border-base-300">
      <div className="card-body p-6">
        {/* Header with Avatar */}
        <div className="flex items-start gap-4 mb-4">
          <div className="avatar">
            <div className="w-24 h-24 rounded-full ring ring-primary ring-offset-base-100 ring-offset-2">
              <img src={user.profilePic} alt={user.fullName} />
            </div>
          </div>
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-2">
              <h2 className="text-2xl font-bold">{user.fullName}</h2>
              <VerifiedBadge isVerified={user.isEmailVerified} size="md" />
            </div>
            {user.occupation && (
              <div className="flex items-center gap-2 text-base-content/70 mb-1">
                <Briefcase className="w-4 h-4 text-primary" />
                <span className="font-medium">{user.occupation}</span>
              </div>
            )}
            {user.age && (
              <div className="flex items-center gap-2 text-base-content/70 mb-1">
                <Cake className="w-4 h-4 text-secondary" />
                <span>{user.age} years old</span>
              </div>
            )}
            {user.gender && (
              <div className="flex items-center gap-2 text-base-content/70">
                <User className="w-4 h-4 text-accent" />
                <span>{user.gender}</span>
              </div>
            )}
          </div>
        </div>

        <div className="divider my-2"></div>

        {/* Bio */}
        {user.bio && (
          <div className="mb-4">
            <h3 className="font-semibold text-sm mb-2 flex items-center gap-2">
              <Award className="w-4 h-4 text-warning" />
              About
            </h3>
            <p className="text-sm text-base-content/80">{user.bio}</p>
          </div>
        )}

        {/* Languages */}
        <div className="mb-4">
          <h3 className="font-semibold text-sm mb-2 flex items-center gap-2">
            <Globe className="w-4 h-4 text-info" />
            Languages
          </h3>
          <div className="flex flex-wrap gap-2">
            {user.nativeLanguage && (
              <div className="badge badge-primary gap-2">
                {getLanguageFlag(user.nativeLanguage)}
                {user.nativeLanguage} (Native)
              </div>
            )}
            {user.learningLanguage && (
              <div className="badge badge-secondary gap-2">
                {getLanguageFlag(user.learningLanguage)}
                {user.learningLanguage} (Learning)
              </div>
            )}
          </div>
        </div>

        {/* Interests */}
        {user.interests && user.interests.length > 0 && (
          <div className="mb-4">
            <h3 className="font-semibold text-sm mb-2 flex items-center gap-2">
              <Heart className="w-4 h-4 text-error" />
              Interests
            </h3>
            <div className="flex flex-wrap gap-2">
              {user.interests.map((interest, idx) => (
                <span key={idx} className="badge badge-ghost">
                  {interest}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Contact Information */}
        <div className="space-y-2">
          {user.location && (
            <div className="flex items-center gap-2 text-sm">
              <MapPin className="w-4 h-4 text-success" />
              <span>{user.location}</span>
            </div>
          )}
          {user.email && (
            <div className="flex items-center gap-2 text-sm">
              <Mail className="w-4 h-4 text-info" />
              <span>{user.email}</span>
            </div>
          )}
          {user.phoneNumber && (
            <div className="flex items-center gap-2 text-sm">
              <Phone className="w-4 h-4 text-warning" />
              <span>+91 {user.phoneNumber}</span>
            </div>
          )}
          {user.createdAt && (
            <div className="flex items-center gap-2 text-sm text-base-content/60">
              <Calendar className="w-4 h-4" />
              <span>Joined {new Date(user.createdAt).toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default UserProfileCard;
