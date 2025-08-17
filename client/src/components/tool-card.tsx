import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";

interface ToolCardProps {
  title: string;
  description: string;
  icon: React.ReactNode;
  gradient: string;
  buttonText: string;
  buttonColor: string;
  onClick: () => void;
  className?: string;
}

export default function ToolCard({
  title,
  description,
  icon,
  gradient,
  buttonText,
  buttonColor,
  onClick,
  className
}: ToolCardProps) {
  return (
    <Card className={cn(
      "bg-gaming-gray border-gaming-light hover:border-gaming-accent transition-all duration-300 transform hover:scale-105 cursor-pointer",
      className
    )}
    onClick={onClick}
    data-testid={`tool-card-${title.toLowerCase().replace(/\s+/g, '-')}`}>
      <CardContent className="p-8">
        <div className={cn(
          "w-16 h-16 rounded-xl flex items-center justify-center mb-6 text-2xl text-white",
          gradient
        )}>
          {icon}
        </div>
        
        <h3 className="text-2xl font-bold text-gray-100 mb-4">{title}</h3>
        
        <p className="text-gray-400 mb-6 leading-relaxed">
          {description}
        </p>
        
        <Button
          className={cn(
            "w-full font-semibold py-3 px-6 rounded-lg transition-all duration-200 transform hover:scale-105 active:scale-95",
            buttonColor
          )}
          data-testid={`button-${title.toLowerCase().replace(/\s+/g, '-')}`}
        >
          {buttonText}
        </Button>
      </CardContent>
    </Card>
  );
}
