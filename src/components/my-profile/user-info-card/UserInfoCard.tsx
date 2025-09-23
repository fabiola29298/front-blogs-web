import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@/src/components/ui/avatar";
import { User } from "@/src/modules/users/models/user.model";

interface UserInfoProps {
  user?: User;
}

export const UserInfoCard = ({ user }: UserInfoProps) => {
  return (
    <div className="flex gap-x-4 items-center">
      <Avatar>
        <AvatarImage src="https://github.com/shadcn.png" />
        <AvatarFallback>CN</AvatarFallback>
      </Avatar>

      <div>
        <h1 className="text-xl font-bold text-white">{user?.firstName}</h1>
        <p className="text-xs text-white">{user?.email}</p>
      </div>
    </div>
  );
};
