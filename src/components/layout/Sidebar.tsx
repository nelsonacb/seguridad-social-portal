import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Badge } from "../ui/badge";
import { Separator } from "../ui/separator";
import { Shield } from "lucide-react";
import { tramites } from "../../data/tramites";
import type { SidebarProps } from "@/interfaces";
import { getCategoryIcon, getCategoryColor } from "@/utils";
import { AditionalInfo } from "./AditionalInfo";

const Sidebar: React.FC<SidebarProps> = ({
  onTramiteSelect,
  selectedTramite,
}) => {
  const groupedTramites = tramites.reduce((acc, tramite) => {
    if (!acc[tramite.categoria]) {
      acc[tramite.categoria] = [];
    }
    acc[tramite.categoria].push(tramite);
    return acc;
  }, {} as Record<string, typeof tramites>);

  return (
    <div className="w-full lg:w-80 space-y-4">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Shield className="h-5 w-5" />
            Trámites Disponibles
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {Object.entries(groupedTramites).map(
            ([categoria, tramitesCategoria]) => (
              <div key={categoria}>
                <div className="flex items-center gap-2 mb-3">
                  {getCategoryIcon(categoria)}
                  <h3 className="font-medium text-sm uppercase tracking-wide text-muted-foreground">
                    {categoria === "emplantillamiento" && "Emplantillamiento"}
                    {categoria === "autorizacion" && "Autorización"}
                    {categoria === "pension" && "Pensiones"}
                  </h3>
                  <Badge variant="secondary" className="text-xs">
                    {tramitesCategoria.length}
                  </Badge>
                </div>

                <div className="space-y-2">
                  {tramitesCategoria.map((tramite) => (
                    <div
                      key={tramite.id}
                      className={`p-3 rounded-lg border cursor-pointer transition-all hover:shadow-md ${
                        selectedTramite === tramite.id
                          ? "border-primary bg-primary/5"
                          : "border-border hover:border-primary/50"
                      }`}
                      onClick={() => onTramiteSelect?.(tramite.id)}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div className="flex-1 min-w-0">
                          <h4 className="font-medium text-sm leading-tight mb-1">
                            {tramite.titulo}
                          </h4>
                          <p className="text-xs text-muted-foreground line-clamp-2">
                            {tramite.descripcion}
                          </p>
                        </div>
                        <div className="flex flex-col gap-1">
                          <Badge
                            variant="outline"
                            className={`text-xs ${getCategoryColor(
                              tramite.categoria
                            )}`}
                          >
                            {getCategoryIcon(tramite.categoria)}
                          </Badge>
                          {!tramite.requiereAuth && (
                            <Badge variant="secondary" className="text-xs">
                              Público
                            </Badge>
                          )}
                        </div>
                      </div>

                      <div className="mt-2 pt-2 border-t border-border/50">
                        <p className="text-xs text-muted-foreground">
                          {tramite.campos.length} campos •{" "}
                          {tramite.documentosRequeridos.length} documentos
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                {categoria !== "pension" && <Separator className="my-4" />}
              </div>
            )
          )}
        </CardContent>
      </Card>

      {/* Información adicional */}
      <AditionalInfo />
    </div>
  );
};

export default Sidebar;
