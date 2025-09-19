"use client"
import { Button } from "@/src/components/ui/button";

import { Heart, MessageCircle } from "lucide-react";

interface Props {
    likes: number;
    comments: number; 
}

export const FooterBlogsCard = ({ likes, comments }: Props ) => {
 


    return (
        <div className="w-full px-2 flex flex-row gap-3 justify-evenly ">
            <Button variant="wborder" size="sm" ><Heart /> {likes} 
            <span className="hidden ">Me gusta</span>
           </Button> 
            <Button variant="wborder" size="sm" ><MessageCircle />{comments} 
            <span className="hidden ">Comentarios</span>
            </Button>
         
        </div>
    
    )
}