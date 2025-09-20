 
import { Card, CardContent, CardHeader } from "@/src/components/ui/card" 
import { Badge } from "@/src/components/ui/badge"
export const TopicsCard = ( ) => {
  return(
  <Card className="bg-card border-border">
    <CardHeader>
      <h3 className="font-semibold text-foreground">Temas Populares</h3>
    </CardHeader>
    <CardContent>
      <div className="flex flex-wrap gap-2">
        <Badge
          variant="secondary"
          className="cursor-pointer hover:bg-primary hover:text-primary-foreground transition-colors"
        >
          JavaScript
        </Badge>
        <Badge
          variant="secondary"
          className="cursor-pointer hover:bg-primary hover:text-primary-foreground transition-colors"
        >
          React
        </Badge>
        <Badge
          variant="secondary"
          className="cursor-pointer hover:bg-primary hover:text-primary-foreground transition-colors"
        >
          TypeScript
        </Badge>
        <Badge
          variant="secondary"
          className="cursor-pointer hover:bg-primary hover:text-primary-foreground transition-colors"
        >
          Next.js
        </Badge>
        <Badge
          variant="secondary"
          className="cursor-pointer hover:bg-primary hover:text-primary-foreground transition-colors"
        >
          Node.js
        </Badge>
        <Badge
          variant="secondary"
          className="cursor-pointer hover:bg-primary hover:text-primary-foreground transition-colors"
        >
          CSS
        </Badge>
        <Badge
          variant="secondary"
          className="cursor-pointer hover:bg-primary hover:text-primary-foreground transition-colors"
        >
          DevOps
        </Badge>
        <Badge
          variant="secondary"
          className="cursor-pointer hover:bg-primary hover:text-primary-foreground transition-colors"
        >
          IA
        </Badge>
      </div>
    </CardContent>
  </Card>
  )
};

