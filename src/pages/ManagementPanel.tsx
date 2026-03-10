import { useState, useEffect, useRef } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { Button } from "@/components/ui/button";
import { Smartphone, LogOut } from "lucide-react";
import RepairForm from "@/components/management/RepairForm";
import RepairList from "@/components/management/RepairList";
import type { EditRepairData } from "@/components/management/RepairForm";

const ManagementPanel = () => {
  const { user, signOut } = useAuth();
  const [refreshTrigger, setRefreshTrigger] = useState(0);
  const [editingRepair, setEditingRepair] = useState<EditRepairData | null>(null);
  const formRef = useRef<HTMLDivElement>(null);

  // Add noindex meta tag
  useEffect(() => {
    const meta = document.createElement("meta");
    meta.name = "robots";
    meta.content = "noindex, nofollow";
    document.head.appendChild(meta);
    return () => {
      document.head.removeChild(meta);
    };
  }, []);

  const handleEditRepair = (repair: any) => {
    setEditingRepair(repair as EditRepairData);
    formRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-1.5 rounded-lg bg-primary/10">
              <Smartphone className="h-5 w-5 text-primary" />
            </div>
            <div>
              <h1 className="text-lg font-bold text-gradient">FixMyMobile</h1>
              <p className="text-xs text-muted-foreground">Πίνακας Διαχείρισης</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-xs text-muted-foreground hidden sm:block">
              {user?.email}
            </span>
            <Button
              variant="ghost"
              size="sm"
              onClick={signOut}
              className="text-muted-foreground hover:text-foreground"
            >
              <LogOut className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-6 space-y-6 max-w-4xl">
        <div ref={formRef}>
          <RepairForm
            onRepairCreated={() => setRefreshTrigger((n) => n + 1)}
            editingRepair={editingRepair}
            onCancelEdit={() => setEditingRepair(null)}
          />
        </div>
        <RepairList
          refreshTrigger={refreshTrigger}
          onEditRepair={handleEditRepair}
        />
      </main>
    </div>
  );
};

export default ManagementPanel;
