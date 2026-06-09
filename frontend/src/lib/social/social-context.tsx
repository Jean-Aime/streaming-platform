import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { apiClient } from '@/lib/api/client';

export interface UserProfile {
  id: string;
  name: string;
  avatar?: string;
  bio?: string;
  followers: number;
  following: number;
  isFollowing?: boolean;
}

export interface Share {
  id: string;
  movieId: string;
  userId: string;
  userName: string;
  message?: string;
  sharedAt: string;
  platform: 'twitter' | 'facebook' | 'whatsapp' | 'email' | 'link';
}

export interface Recommendation {
  id: string;
  movieId: string;
  fromUserId: string;
  toUserId: string;
  message?: string;
  createdAt: string;
  status: 'pending' | 'accepted' | 'rejected';
}

export interface SocialContextType {
  userProfile: UserProfile | null;
  followers: UserProfile[];
  following: UserProfile[];
  recommendations: Recommendation[];
  shares: Share[];
  followUser: (userId: string) => Promise<void>;
  unfollowUser: (userId: string) => Promise<void>;
  shareMovie: (movieId: string, platform: Share['platform'], message?: string) => Promise<void>;
  recommendMovie: (movieId: string, toUserId: string, message?: string) => Promise<void>;
  acceptRecommendation: (recommendationId: string) => Promise<void>;
  rejectRecommendation: (recommendationId: string) => Promise<void>;
  getRecommendations: () => Recommendation[];
  isFollowing: (userId: string) => boolean;
}

const SocialContext = createContext<SocialContextType | undefined>(undefined);

export function SocialProvider({ children }: { children: ReactNode }) {
  const [userProfile, setUserProfile] = useState<UserProfile | null>(null);
  const [followers, setFollowers] = useState<UserProfile[]>([]);
  const [following, setFollowing] = useState<UserProfile[]>([]);
  const [recommendations, setRecommendations] = useState<Recommendation[]>([]);
  const [shares, setShares] = useState<Share[]>([]);

  useEffect(() => {
    const stored = localStorage.getItem('social');
    if (stored) {
      try {
        const data = JSON.parse(stored);
        setFollowers(data.followers || []);
        setFollowing(data.following || []);
        setRecommendations(data.recommendations || []);
        setShares(data.shares || []);
      } catch (e) {
        console.error('Failed to load social data from storage');
      }
    }
  }, []);

  useEffect(() => {
    localStorage.setItem(
      'social',
      JSON.stringify({ followers, following, recommendations, shares })
    );
  }, [followers, following, recommendations, shares]);

  const followUser = async (userId: string) => {
    try {
      const user = await apiClient.post<UserProfile>(
        `/social/follow/${encodeURIComponent(userId)}`,
        {},
      );
      setFollowing((prev) => [...prev, user]);
    } catch (err) {
      console.error('Failed to follow user:', err);
      throw err;
    }
  };

  const unfollowUser = async (userId: string) => {
    try {
      await apiClient.delete(`/social/follow/${encodeURIComponent(userId)}`);
      setFollowing((prev) => prev.filter((u) => u.id !== userId));
    } catch (err) {
      console.error('Failed to unfollow user:', err);
      throw err;
    }
  };

  const shareMovie = async (
    movieId: string,
    platform: Share['platform'],
    message?: string
  ) => {
    try {
      const share = await apiClient.post<Share>('/social/share', {
        movieId,
        platform,
        message,
      });
      setShares((prev) => [share, ...prev]);
    } catch (err) {
      console.error('Failed to share movie:', err);
      throw err;
    }
  };

  const recommendMovie = async (
    movieId: string,
    toUserId: string,
    message?: string
  ) => {
    try {
      const recommendation = await apiClient.post<Recommendation>(
        '/social/recommend',
        { movieId, toUserId, message },
      );
      setRecommendations((prev) => [recommendation, ...prev]);
    } catch (err) {
      console.error('Failed to recommend movie:', err);
      throw err;
    }
  };

  const acceptRecommendation = async (recommendationId: string) => {
    try {
      await apiClient.post(
        `/social/recommendations/${encodeURIComponent(recommendationId)}/accept`,
        {},
      );
      setRecommendations((prev) =>
        prev.map((r) =>
          r.id === recommendationId ? { ...r, status: 'accepted' } : r
        )
      );
    } catch (err) {
      console.error('Failed to accept recommendation:', err);
      throw err;
    }
  };

  const rejectRecommendation = async (recommendationId: string) => {
    try {
      await apiClient.post(
        `/social/recommendations/${encodeURIComponent(recommendationId)}/reject`,
        {},
      );
      setRecommendations((prev) =>
        prev.map((r) =>
          r.id === recommendationId ? { ...r, status: 'rejected' } : r
        )
      );
    } catch (err) {
      console.error('Failed to reject recommendation:', err);
      throw err;
    }
  };

  const getRecommendations = () => {
    return recommendations.filter((r) => r.status === 'pending');
  };

  const isFollowing = (userId: string) => {
    return following.some((u) => u.id === userId);
  };

  const value: SocialContextType = {
    userProfile,
    followers,
    following,
    recommendations,
    shares,
    followUser,
    unfollowUser,
    shareMovie,
    recommendMovie,
    acceptRecommendation,
    rejectRecommendation,
    getRecommendations,
    isFollowing,
  };

  return (
    <SocialContext.Provider value={value}>
      {children}
    </SocialContext.Provider>
  );
}

export function useSocial() {
  const context = useContext(SocialContext);
  if (!context) {
    throw new Error('useSocial must be used within SocialProvider');
  }
  return context;
}
