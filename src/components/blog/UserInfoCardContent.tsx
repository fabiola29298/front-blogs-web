 
import { Avatar, AvatarFallback, AvatarImage } from "@/src/components/ui/avatar" 
import { Card, CardContent, CardHeader } from "@/src/components/ui/card" 
 
interface Props {
    authorName: string; 
}

export const UserInfoCardContent = ({ authorName }: Props ) => {
  return (
    <Card className="bg-purple border-none">
        <CardHeader className="pb-4">
        <div className="flex items-start gap-4">
            <Avatar className="w-16 h-16">
            <AvatarImage src="/professional-developer-portrait.png" />
            <AvatarFallback>AM</AvatarFallback>
            </Avatar>
            <div className="flex-1">
            <h3 className="font-semibold text-white">{authorName}</h3>
            <p className="text-sm text-muted-foreground">Senior Full Stack Developer</p>
            </div>
        </div>
        </CardHeader>
        <CardContent className="pt-0">
        <p className="text-sm text-white leading-relaxed mb-4">
            Desarrolladora apasionada con más de 8 años de experiencia en tecnologías web modernas. Especializada
            en React, Node.js y arquitecturas escalables.
        </p>
        <div className="flex items-center gap-2 text-xs text-white mb-4">
            <span>2.3k seguidores</span>
            <span>•</span>
            <span>156 artículos</span>
        </div> 
        </CardContent>
    </Card>
  );
};

