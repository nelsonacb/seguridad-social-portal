import React from "react";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import { ScrollArea } from "../ui/scroll-area";
import { FileText, List, ChevronRight, X } from "lucide-react";
import { getTramiteTypes } from "../../data/tramites-examples";
import { tramites } from "../../data/tramites";
import type { TramitesSidebarProps } from "@/interfaces";

const TramitesSidebar: React.FC<TramitesSidebarProps> = ({
  selectedType,
  onTypeSelect,
  isOpen,
  onClose,
}) => {
  const tramiteTypes = getTramiteTypes();
  const totalTramites = tramiteTypes.reduce((sum, type) => sum + type.count, 0);

  if (!isOpen) return null;

  return (
    <>
      {/* Overlay para móvil */}
      <div
        className="fixed inset-0 bg-black/50 z-40 lg:hidden"
        onClick={onClose}
      />

      {/* Sidebar */}
      <div className="w-80 bg-background border-r border-border flex-shrink-0 fixed lg:relative inset-y-0 left-0 z-50 lg:z-auto">
        <div className="flex flex-col h-full">
          <div className="p-4 border-b border-border">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold flex items-center gap-2">
                <List className="h-5 w-5" />
                Tipos de Trámites
              </h2>
              <Button
                variant="ghost"
                size="sm"
                onClick={onClose}
                className="lg:hidden"
              >
                <X className="h-4 w-4" />
              </Button>
            </div>
            <p className="text-sm text-muted-foreground mt-1">
              Selecciona un tipo para ver los trámites
            </p>
          </div>

          <ScrollArea className="flex-1">
            <div className="p-4 space-y-2">
              {/* Opción para ver todos */}
              <Button
                variant={selectedType === null ? "default" : "ghost"}
                className="w-full justify-between h-auto p-3"
                onClick={() => onTypeSelect(null)}
              >
                <div className="flex items-center gap-3">
                  <FileText className="h-4 w-4" />
                  <span>Todos los Trámites</span>
                </div>
                <div className="flex items-center gap-2">
                  <Badge variant="secondary">{totalTramites}</Badge>
                  <ChevronRight className="h-4 w-4" />
                </div>
              </Button>

              {/* Tipos específicos */}
              {tramiteTypes.map((type) => {
                const tramiteInfo = tramites.find((t) => t.id === type.id);
                return (
                  <Button
                    key={type.id}
                    variant={selectedType === type.id ? "default" : "ghost"}
                    className="w-full justify-between h-auto p-3"
                    onClick={() => onTypeSelect(type.id)}
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center">
                        <span className="text-xs font-medium text-primary">
                          {/* {tramiteInfo?.icon || "📄"} */}
                          {"📄"}
                        </span>
                      </div>
                      <div className="text-left">
                        <div className="font-medium">{type.name}</div>
                        <div className="text-xs text-muted-foreground">
                          {tramiteInfo?.categoria}
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge variant="secondary">{type.count}</Badge>
                      <ChevronRight className="h-4 w-4" />
                    </div>
                  </Button>
                );
              })}
            </div>
          </ScrollArea>

          <div className="p-4 border-t border-border">
            <div className="text-xs text-muted-foreground text-center">
              Total: {totalTramites} trámites registrados
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default TramitesSidebar;
