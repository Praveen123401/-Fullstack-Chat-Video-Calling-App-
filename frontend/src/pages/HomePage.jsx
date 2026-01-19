import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useEffect, useState } from "react";
import {
  getOutgoingFriendReqs,
  getRecommendedUsers,
  getUserFriends,
  sendFriendRequest,
} from "../lib/api";
import { Link } from "react-router";
import { CheckCircleIcon, MapPinIcon, UserPlusIcon, UsersIcon, MessageCircle, Video, TrendingUp, ShieldCheck, Briefcase, Cake, Heart } from "lucide-react";
import "../styles/home.css";

import { capitialize } from "../lib/utils";

import FriendCard, { getLanguageFlag } from "../components/FriendCard";
import NoFriendsFound from "../components/NoFriendsFound";
import useAuthUser from "../hooks/useAuthUser";
import VerifiedBadge from "../components/VerifiedBadge";

const HomePage = () => {
  const queryClient = useQueryClient();
  const [outgoingRequestsIds, setOutgoingRequestsIds] = useState(new Set());
  const { authUser } = useAuthUser();

  const { data: friends = [], isLoading: loadingFriends } = useQuery({
    queryKey: ["friends"],
    queryFn: getUserFriends,
  });

  const { data: recommendedUsers = [], isLoading: loadingUsers } = useQuery({
    queryKey: ["users"],
    queryFn: getRecommendedUsers,
  });

  const { data: outgoingFriendReqs } = useQuery({
    queryKey: ["outgoingFriendReqs"],
    queryFn: getOutgoingFriendReqs,
  });

  const { mutate: sendRequestMutation, isPending } = useMutation({
    mutationFn: sendFriendRequest,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["outgoingFriendReqs"] }),
  });

  useEffect(() => {
    const outgoingIds = new Set();
    if (outgoingFriendReqs && outgoingFriendReqs.length > 0) {
      outgoingFriendReqs.forEach((req) => {
        outgoingIds.add(req.recipient._id);
      });
      setOutgoingRequestsIds(outgoingIds);
    }
  }, [outgoingFriendReqs]);

  return (
    <div className="home-container">
      <div className="home-max-width">
        <div className="hero-section">
          <div className="hero-content">
            <div className="hero-text">
              <h1>Your Friends</h1>
              <p>Stay connected with your language learning partners</p>
            </div>
            <Link to="/notifications" className="hero-button">
              <UsersIcon className="size-4" />
              Friend Requests
            </Link>
          </div>
        </div>

        {/* Feature Cards Section */}
        <div className="features-section">
          <div className="feature-box feature-box-1">
            <div className="feature-icon-wrapper">
              <MessageCircle className="feature-icon" />
            </div>
            <h3 className="feature-title">Real-time Messaging</h3>
            <p className="feature-description">Connect instantly with friends through seamless chat</p>
            <div className="feature-check">
              <CheckCircleIcon className="check-icon" />
            </div>
          </div>

          <div className="feature-box feature-box-2">
            <div className="feature-icon-wrapper">
              <Video className="feature-icon" />
            </div>
            <h3 className="feature-title">Video & Audio Calls</h3>
            <p className="feature-description">Crystal clear video calling experience</p>
            <div className="feature-check">
              <CheckCircleIcon className="check-icon" />
            </div>
          </div>

          <div className="feature-box feature-box-3">
            <div className="feature-icon-wrapper">
              <TrendingUp className="feature-icon" />
            </div>
            <h3 className="feature-title">Track Your Progress</h3>
            <p className="feature-description">Monitor your learning journey and achievements</p>
            <div className="feature-check">
              <CheckCircleIcon className="check-icon" />
            </div>
          </div>
        </div>

        {loadingFriends ? (
          <div className="loading-container">
            <div className="spinner"></div>
          </div>
        ) : friends.length === 0 ? (
          <NoFriendsFound />
        ) : (
          <section>
            <div className="section-header">
              <h2>Your Friends ({friends.length})</h2>
              <p>Chat, call, and practice languages together</p>
            </div>
            <div className="user-grid">
              {friends.map((friend) => (
                <FriendCard key={friend._id} friend={friend} />
              ))}
            </div>
          </section>
        )}

        {/* Meet New Learners Section */}
        <section>
          <div className="section-header">
            <h2>Meet New People</h2>
            <p>Discover amazing language learners to connect with</p>
          </div>

          {loadingUsers ? (
            <div className="loading-container">
              <div className="spinner"></div>
            </div>
          ) : recommendedUsers.length === 0 ? (
            <div className="empty-state">
              <h3>No recommendations available</h3>
              <p>Check back later for new people to connect with!</p>
            </div>
          ) : (
            <div className="user-grid">
              {recommendedUsers.map((user) => {
                const hasRequestBeenSent = outgoingRequestsIds.has(user._id);

                return (
                  <div key={user._id} className="user-card">
                    <div className="user-card-content">
                      <div className="user-header">
                        <div className="user-avatar">
                          <img src={user.profilePic} alt={user.fullName} />
                        </div>

                        <div className="user-info">
                          <div className="flex items-center gap-2">
                            <h3 className="user-name">{user.fullName}</h3>
                            <VerifiedBadge isVerified={user.isEmailVerified} size="sm" />
                          </div>
                          {user.isEmailVerified && (
                            <div className="flex items-center gap-1 text-xs text-success mt-1">
                              <ShieldCheck className="w-3 h-3" />
                              <span>Verified Profile</span>
                            </div>
                          )}
                          {user.location && (
                            <p className="user-location">
                              <MapPinIcon className="size-3" />
                              {user.location}
                            </p>
                          )}
                          {user.age && (
                            <p className="text-xs text-base-content/60 flex items-center gap-1 mt-1">
                              <Cake className="size-3" />
                              {user.age} years old
                            </p>
                          )}
                          {user.occupation && (
                            <p className="text-xs text-base-content/70 flex items-center gap-1 mt-1">
                              <Briefcase className="size-3 text-primary" />
                              {user.occupation}
                            </p>
                          )}
                        </div>
                      </div>

                      <div className="language-badges">
                        <span className="badge badge-primary">
                          {getLanguageFlag(user.nativeLanguage)}
                          {capitialize(user.nativeLanguage)}
                        </span>
                        <span className="badge badge-secondary">
                          {getLanguageFlag(user.learningLanguage)}
                          {capitialize(user.learningLanguage)}
                        </span>
                      </div>

                      {user.bio && <p className="user-bio">{user.bio}</p>}

                      {user.interests && user.interests.length > 0 && (
                        <div className="mb-3">
                          <div className="flex items-center gap-1 mb-1">
                            <Heart className="size-3 text-error" />
                            <span className="text-xs font-semibold">Interests:</span>
                          </div>
                          <div className="flex flex-wrap gap-1">
                            {user.interests.slice(0, 4).map((interest, idx) => (
                              <span key={idx} className="badge badge-sm badge-outline">
                                {interest}
                              </span>
                            ))}
                            {user.interests.length > 4 && (
                              <span className="badge badge-sm">+{user.interests.length - 4}</span>
                            )}
                          </div>
                        </div>
                      )}

                      <div className="flex gap-2">
                        <Link 
                          to={`/profile/${user._id}`}
                          className="action-button"
                        >
                          View Profile
                        </Link>
                        <button
                          className={`action-button ${hasRequestBeenSent ? "" : "primary"}`}
                          onClick={() => sendRequestMutation(user._id)}
                          disabled={hasRequestBeenSent || isPending}
                        >
                          {hasRequestBeenSent ? (
                            <>
                              <CheckCircleIcon className="size-4" />
                              Request Sent
                            </>
                          ) : (
                            <>
                              <UserPlusIcon className="size-4" />
                              Send Request
                            </>
                          )}
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </section>
      </div>
    </div>
  );
};

export default HomePage;
