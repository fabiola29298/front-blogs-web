import { Avatar, AvatarFallback, AvatarImage } from "@/src/components/ui/avatar"
 
export const UserInfoCard = () => {
    return (
    <div className="flex gap-x-4 items-center">
      <Avatar>
        <AvatarImage src="https://github.com/shadcn.png" />
        <AvatarFallback>CN</AvatarFallback>
      </Avatar>
      <div>
        <h1 className="text-xl font-bold text-white">Nombre</h1>
        <p className="text-xs text-white">correo</p>
      </div>
    </div>
      
    )
}