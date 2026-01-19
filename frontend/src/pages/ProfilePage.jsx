import { useParams, useNavigate } from "react-router";
import { useQuery } from "@tanstack/react-query";
import { ArrowLeft, MessageCircle, Video, UserPlus, UserMinus, CheckCircle, Users, Calendar, TrendingUp, Award, BookOpen } from "lucide-react";
import { axiosInstance } from "../lib/axios";
import PageLoader from "../components/PageLoader";
import UserProfileCard from "../components/UserProfileCard";
import useAuthUser from "../hooks/useAuthUser";
import { useState } from "react";
import toast from "react-hot-toast";
import OnlineStatusIndicator from "../components/OnlineStatusIndicator";

const ProfilePage = () => {
  const { id: userId } = useParams();
  const navigate = useNavigate();
  const { authUser } = useAuthUser();
  const [actionLoading, setActionLoading] = useState(false);

  const { data: profileUser, isLoading } = useQuery({
    queryKey: ["profile", userId],
    queryFn: async () => {
      const response = await axiosInstance.get(`/users/${userId}`);
      return response.data;
    },
  });

  const isFriend = authUser?.friends?.includes(userId);
  const isOwnProfile = authUser?._id === userId;

  const handleSendMessage = () => {
    navigate(`/chat/${userId}`);
  };

  const handleVideoCall = () => {
    navigate(`/call/${userId}`);
  };

  const handleAddFriend = async () => {
    setActionLoading(true);
    try {
      await axiosInstance.post(`/users/friend-request/${userId}`);
      toast.success("Friend request sent!");
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to send friend request");
    } finally {
      setActionLoading(false);
    }
  };

  if (isLoading) return <PageLoader />;

  if (!profileUser) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold mb-4">User not found</h2>
          <button onClick={() => navigate("/")} className="btn btn-primary">
            Go Home
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-base-100 p-4">
      <div className="max-w-6xl mx-auto">
        {/* Back Button */}
        <button
          onClick={() => navigate(-1)}
          className="btn btn-ghost btn-sm mb-4 gap-2"
        >
          <ArrowLeft className="w-4 h-4" />
          Back
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Column - Profile Card */}
          <div className="lg:col-span-2">
            <UserProfileCard user={profileUser} />

            {/* Action Buttons */}
            {!isOwnProfile && (
              <div className="mt-6 flex flex-wrap gap-3">
                {isFriend ? (
                  <>
                    <button
                      onClick={handleSendMessage}
                      className="btn btn-primary gap-2 flex-1"
                    >
                      <MessageCircle className="w-5 h-5" />
                      Send Message
                    </button>
                    <button
                      onClick={handleVideoCall}
                      className="btn btn-secondary gap-2 flex-1"
                    >
                      <Video className="w-5 h-5" />
                      Video Call
                    </button>
                  </>
                ) : (
                  <button
                    onClick={handleAddFriend}
                    className="btn btn-primary gap-2 w-full"
                    disabled={actionLoading}
                  >
                    {actionLoading ? (
                      <>
                        <span className="loading loading-spinner loading-sm"></span>
                        Sending Request...
                      </>
                    ) : (
                      <>
                        <UserPlus className="w-5 h-5" />
                        Add Friend
                      </>
                    )}
                  </button>
                )}
              </div>
            )}

            {/* Own Profile Actions */}
            {isOwnProfile && (
              <div className="mt-6">
                <button
                  onClick={() => navigate("/onboarding")}
                  className="btn btn-outline gap-2 w-full"
                >
                  Edit Profile
                </button>
              </div>
            )}
          </div>

          {/* Right Column - Additional Info */}
          <div className="space-y-4">
            {/* Status Card */}
            <div className="card bg-base-200 shadow-lg border border-base-300">
              <div className="card-body p-4">
                <h3 className="font-bold text-lg mb-3 flex items-center gap-2">
                  <TrendingUp className="w-5 h-5 text-success" />
                  Status
                </h3>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-base-content/70">Online Status</span>
                    <OnlineStatusIndicator userId={profileUser._id} />
                  </div>
                  {profileUser.createdAt && (
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-base-content/70">Member Since</span>
                      <span className="text-sm font-medium">
                        {new Date(profileUser.createdAt).toLocaleDateString('en-US', { month: 'short', year: 'numeric' })}
                      </span>
                    </div>
                  )}
                  {profileUser.friends && (
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-base-content/70">Friends</span>
                      <div className="badge badge-primary">{profileUser.friends.length}</div>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Learning Goals */}
            {(profileUser.nativeLanguage || profileUser.learningLanguage) && (
              <div className="card bg-base-200 shadow-lg border border-base-300">
                <div className="card-body p-4">
                  <h3 className="font-bold text-lg mb-3 flex items-center gap-2">
                    <BookOpen className="w-5 h-5 text-info" />
                    Language Journey
                  </h3>
                  <div className="space-y-3">
                    {profileUser.nativeLanguage && (
                      <div>
                        <p className="text-xs text-base-content/60 mb-1">Native Speaker</p>
                        <div className="badge badge-primary gap-2">
                          {profileUser.nativeLanguage}
                        </div>
                      </div>
                    )}
                    {profileUser.learningLanguage && (
                      <div>
                        <p className="text-xs text-base-content/60 mb-1">Learning</p>
                        <div className="badge badge-secondary gap-2">
                          {profileUser.learningLanguage}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            )}

            {/* Quick Stats */}
            {isOwnProfile && (
              <div className="card bg-gradient-to-br from-primary/10 to-secondary/10 shadow-lg border border-primary/20">
                <div className="card-body p-4">
                  <h3 className="font-bold text-lg mb-3 flex items-center gap-2">
                    <Award className="w-5 h-5 text-warning" />
                    Your Stats
                  </h3>
                  <div className="grid grid-cols-2 gap-3">
                    <div className="text-center p-3 bg-base-100 rounded-lg">
                      <div className="text-2xl font-bold text-primary">
                        {profileUser.friends?.length || 0}
                      </div>
                      <div className="text-xs text-base-content/60">Friends</div>
                    </div>
                    <div className="text-center p-3 bg-base-100 rounded-lg">
                      <div className="text-2xl font-bold text-secondary">
                        {profileUser.isEmailVerified ? "✓" : "×"}
                      </div>
                      <div className="text-xs text-base-content/60">Verified</div>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;
