export interface UserProfile {
  userId: string;
  email: string;
  fullName: string;
  username: string;
  avatarColor?: string;
  createdAt: Date | any;
  updatedAt: Date | any;
}
