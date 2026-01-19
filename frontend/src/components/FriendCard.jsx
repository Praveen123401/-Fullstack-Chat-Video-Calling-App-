import { Link } from "react-router";
import { LANGUAGE_TO_FLAG } from "../constants";
import { MessageCircle, Video, MapPin, Globe, Briefcase, Cake, Heart, User } from "lucide-react";
import OnlineStatusIndicator from "./OnlineStatusIndicator";
import VerifiedBadge from "./VerifiedBadge";

const FriendCard = ({ friend }) => {
  return (
    <div className="card bg-base-200 hover:shadow-lg transition-all hover:scale-[1.02] border border-base-300">
      <div className="card-body p-4">
        {/* USER INFO */}
        <div className="flex items-center gap-3 mb-3">
          <div className="avatar online size-14">
            <div className="rounded-full ring ring-primary ring-offset-base-100 ring-offset-2">
              <img src={friend.profilePic} alt={friend.fullName} />
            </div>
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-1">
              <h3 className="font-bold text-base truncate">{friend.fullName}</h3>
              <VerifiedBadge isVerified={friend.isEmailVerified} size="sm" />
            </div>
            <OnlineStatusIndicator userId={friend._id} />
            {friend.location && (
              <p className="text-xs text-base-content/60 flex items-center gap-1 mt-1">
                <MapPin size={12} />
                {friend.location}
              </p>
            )}
            {friend.age && (
              <p className="text-xs text-base-content/60 flex items-center gap-1">
                <Cake size={12} />
                {friend.age} years old
              </p>
            )}
          </div>
        </div>

        {/* Occupation */}
        {friend.occupation && (
          <div className="mb-2">
            <p className="text-xs text-base-content/70 flex items-center gap-1.5">
              <Briefcase size={14} className="text-primary" />
              <span className="font-medium">{friend.occupation}</span>
            </p>
          </div>
        )}

        {/* Languages */}
        <div className="flex flex-wrap gap-1.5 mb-3">
          <span className="badge badge-secondary text-xs font-semibold gap-1">
            {getLanguageFlag(friend.nativeLanguage)}
            {friend.nativeLanguage}
          </span>
          <span className="badge badge-outline text-xs gap-1">
            <Globe size={12} />
            {friend.learningLanguage}
          </span>
        </div>

        {/* Bio */}
        {friend.bio && (
          <p className="text-xs text-base-content/70 mb-3 line-clamp-2">
            {friend.bio}
          </p>
        )}

        {/* Interests */}
        {friend.interests && friend.interests.length > 0 && (
          <div className="mb-3">
            <div className="flex items-center gap-1 mb-1.5">
              <Heart size={12} className="text-error" />
              <span className="text-xs font-semibold text-base-content/80">Interests:</span>
            </div>
            <div className="flex flex-wrap gap-1">
              {friend.interests.slice(0, 3).map((interest, idx) => (
                <span key={idx} className="badge badge-sm badge-ghost">
                  {interest}
                </span>
              ))}
              {friend.interests.length > 3 && (
                <span className="badge badge-sm badge-ghost">
                  +{friend.interests.length - 3} more
                </span>
              )}
            </div>
          </div>
        )}

        {/* Action Buttons */}
        <div className="grid grid-cols-3 gap-2">
          <Link to={`/profile/${friend._id}`} className="btn btn-outline btn-sm gap-1">
            <User size={14} />
            <span className="hidden sm:inline">Profile</span>
          </Link>
          <Link to={`/chat/${friend._id}`} className="btn btn-primary btn-sm gap-1">
            <MessageCircle size={14} />
            <span className="hidden sm:inline">Chat</span>
          </Link>
          <Link to={`/call/${friend._id}`} className="btn btn-secondary btn-sm gap-1">
            <Video size={14} />
            <span className="hidden sm:inline">Call</span>
          </Link>
        </div>
      </div>
    </div>
  );
};
export default FriendCard;

export function getLanguageFlag(language) {
  if (!language) return null;

  const langLower = language.toLowerCase();
  const countryCode = LANGUAGE_TO_FLAG[langLower];

  if (countryCode) {
    return (
      <img
        src={`https://flagcdn.com/24x18/${countryCode}.png`}
        alt={`${langLower} flag`}
        className="h-3 mr-1 inline-block"
      />
    );
  }
  return null;
}
