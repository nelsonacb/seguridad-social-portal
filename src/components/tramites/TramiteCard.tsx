import React from "react";
import { Link } from "react-router-dom";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "../ui/card";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import { Clock, Users, FileText, Eye } from "lucide-react";
import type { TramiteCardProps } from "../../interfaces";

const TramiteCard: React.FC<TramiteCardProps> = ({ tramite }) => {
  return (
    <Card className="h-full flex flex-col hover:shadow-lg transition-shadow">
      <CardHeader>
        <div className="flex items-start justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
              <span className="text-2xl">{tramite.icon}</span>
            </div>
            <div>
              <CardTitle className="text-lg">{tramite.title}</CardTitle>
              <Badge variant="secondary" className="mt-1">
                {tramite.categoria}
              </Badge>
            </div>
          </div>
        </div>
      </CardHeader>

      <CardContent className="flex-1">
        <CardDescription className="text-sm mb-4">
          {tramite.descripcion}
        </CardDescription>

        <div className="space-y-2 text-sm text-muted-foreground">
          <div className="flex items-center space-x-2">
            <Clock className="h-4 w-4" />
            <span>Tiempo estimado: {tramite.estimatedTime}</span>
          </div>
          <div className="flex items-center space-x-2">
            <Users className="h-4 w-4" />
            <span>Dirigido a: {tramite.targetAudience}</span>
          </div>
          <div className="flex items-center space-x-2">
            <FileText className="h-4 w-4" />
            <span>{tramite.requirements.length} documentos requeridos</span>
          </div>
        </div>
      </CardContent>

      <CardFooter className="flex flex-col gap-2">
        <Button asChild className="w-full">
          <Link to={`/tramite/${tramite.id}`}>Iniciar Trámite</Link>
        </Button>
        <Button variant="outline" asChild className="w-full">
          <Link to="/tramites-view" className="flex items-center gap-2">
            <Eye className="h-4 w-4" />
            Ver Trámites
          </Link>
        </Button>
      </CardFooter>
    </Card>
  );
};

export default TramiteCard;
