import { useEffect, useState, useMemo } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  ClipboardList,
  Loader2,
  Search,
  Printer,
  Pencil,
  Trash2,
  Euro,
  BarChart3,
  Wrench,
  Calendar,
  ChevronLeft,
  ChevronRight,
  FileInput,
  FileOutput,
  MapPin,
  Lock,
} from "lucide-react";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";

interface Repair {
  id: string;
  created_at: string;
  repair_number: string;
  customer_name: string;
  phone: string;
  device_model: string;
  imei: string;
  repair_cost: number;
  warranty_duration: string;
  email: string;
  notes: string | null;
  diagnostic_link: string | null;
  receipt_type?: string;
  device_passcode?: string | null;
  pickup_address?: string | null;
  delivery_address?: string | null;
  invoice_ref?: string | null;
  internal_notes?: string | null;
  check_screen: boolean;
  check_battery: boolean;
  check_charging_port: boolean;
  check_front_camera: boolean;
  check_rear_camera: boolean;
  check_face_touch_id: boolean;
  check_earpiece: boolean;
  check_speakers: boolean;
  check_wifi: boolean;
  check_bluetooth: boolean;
  check_buttons: boolean;
  check_microphones: boolean;
  check_proximity_sensor: boolean;
  check_liquid_contact: boolean;
  pdf_url: string | null;
}

interface RepairListProps {
  refreshTrigger: number;
  onEditRepair?: (repair: Repair) => void;
}

const checklistLabels: Record<string, string> = {
  check_screen: "Οθόνη",
  check_battery: "Μπαταρία",
  check_charging_port: "Θύρα Φόρτισης",
  check_front_camera: "Μπροστινή Κάμερα",
  check_rear_camera: "Πίσω Κάμερα",
  check_face_touch_id: "FaceID / TouchID",
  check_earpiece: "Ακουστικό",
  check_speakers: "Ηχεία",
  check_wifi: "Wi-Fi",
  check_bluetooth: "Bluetooth",
  check_buttons: "Κουμπιά",
  check_microphones: "Μικρόφωνα",
  check_proximity_sensor: "Αισθητήρας Εγγύτητας",
  check_liquid_contact: "Επαφή με υγρά",
};

// Helper function to create Google Maps link from address
const createGoogleMapsLink = (address: string): string => {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`;
};

// Dynamic month options generator based on actual repair data
const generateMonthOptionsFromData = (repairs: Repair[]) => {
  const options = [{ value: "all", label: "Όλοι οι Μήνες" }];
  
  if (repairs.length === 0) {
    return options;
  }

  // Extract unique year-month combinations from repairs
  const uniqueMonths = new Set<string>();
  
  repairs.forEach(repair => {
    const date = new Date(repair.created_at);
    const yearMonth = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;
    uniqueMonths.add(yearMonth);
  });

  // Convert to array and sort in descending order (newest first)
  const sortedMonths = Array.from(uniqueMonths).sort((a, b) => b.localeCompare(a));

  // Create options with proper Greek labels
  sortedMonths.forEach(yearMonth => {
    const [year, month] = yearMonth.split('-');
    const date = new Date(parseInt(year), parseInt(month) - 1, 1);
    const label = date.toLocaleDateString('el-GR', { month: 'long', year: 'numeric' });
    options.push({ value: yearMonth, label });
  });

  return options;
};

const RepairList = ({ refreshTrigger, onEditRepair }: RepairListProps) => {
  const [allRepairs, setAllRepairs] = useState<Repair[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedMonth, setSelectedMonth] = useState("all");
  const [currentPage, setCurrentPage] = useState(1);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const { toast } = useToast();

  const ITEMS_PER_PAGE = 5;

  // Generate month options dynamically from actual repair data
  const monthOptions = useMemo(() => generateMonthOptionsFromData(allRepairs), [allRepairs]);

  const fetchRepairs = async () => {
    try {
      setLoading(true);
      const { data, error } = await supabase
        .from("repairs")
        .select("*")
        .order("created_at", { ascending: false })
        .limit(50000); // Changed from 50 to 50000

      if (error) {
        console.error("Error fetching repairs:", error);
        toast({
          title: "Σφάλμα",
          description: "Αποτυχία φόρτωσης επισκευών",
          variant: "destructive",
        });
      } else if (data) {
        setAllRepairs(data as Repair[]);
      }
    } catch (error) {
      console.error("Unexpected error:", error);
    } finally {
      setLoading(false); // CRITICAL FIX: Always set loading to false
    }
  };

  useEffect(() => {
    fetchRepairs();
  }, [refreshTrigger]);

  // Filter repairs by month
  const monthFilteredRepairs = useMemo(() => {
    if (selectedMonth === "all") {
      return allRepairs;
    }

    return allRepairs.filter(repair => {
      const date = new Date(repair.created_at);
      const repairMonth = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;
      return repairMonth === selectedMonth;
    });
  }, [allRepairs, selectedMonth]);

  // Search filtered repairs
  const searchFilteredRepairs = useMemo(() => {
    if (!searchQuery.trim()) {
      return monthFilteredRepairs;
    }

    const query = searchQuery.toLowerCase();
    return monthFilteredRepairs.filter(
      (repair) =>
        repair.repair_number.toLowerCase().includes(query) ||
        repair.customer_name.toLowerCase().includes(query) ||
        repair.phone.includes(query) ||
        repair.device_model.toLowerCase().includes(query) ||
        repair.imei.includes(query)
    );
  }, [monthFilteredRepairs, searchQuery]);

  // Pagination
  const totalPages = Math.ceil(searchFilteredRepairs.length / ITEMS_PER_PAGE);
  const paginatedRepairs = useMemo(() => {
    const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
    const endIndex = startIndex + ITEMS_PER_PAGE;
    return searchFilteredRepairs.slice(startIndex, endIndex);
  }, [searchFilteredRepairs, currentPage]);

  // Reset to page 1 when filters change
  useEffect(() => {
    setCurrentPage(1);
  }, [searchQuery, selectedMonth]);

  // Calculate statistics based on filtered data
  const statistics = useMemo(() => {
    const totalRepairs = monthFilteredRepairs.length;
    const totalRevenue = monthFilteredRepairs.reduce(
      (sum, repair) => sum + (repair.repair_cost || 0),
      0
    );

    return { totalRepairs, totalRevenue };
  }, [monthFilteredRepairs]);

  const handleDelete = async (id: string) => {
    setDeletingId(id);
    const { error } = await supabase.from("repairs").delete().eq("id", id);

    if (error) {
      toast({
        title: "Σφάλμα",
        description: "Αποτυχία διαγραφής",
        variant: "destructive",
      });
    } else {
      toast({
        title: "Επιτυχής Διαγραφή",
        description: "Η επισκευή διαγράφηκε",
      });
      // Remove from local state immediately
      setAllRepairs((prev) => prev.filter((r) => r.id !== id));
    }
    setDeletingId(null);
  };

  const handlePrint = async (repair: Repair) => {
    if (!repair.pdf_url) {
      toast({
        title: "Σφάλμα",
        description: "Δεν υπάρχει διαθέσιμο PDF",
        variant: "destructive",
      });
      return;
    }

    try {
      const { data, error } = await supabase.storage
        .from("repair-receipts")
        .createSignedUrl(repair.pdf_url, 60);

      if (error) throw error;

      if (data?.signedUrl) {
        window.open(data.signedUrl, "_blank");
      }
    } catch (error) {
      console.error("Error fetching PDF:", error);
      toast({
        title: "Σφάλμα",
        description: "Αποτυχία φόρτωσης PDF",
        variant: "destructive",
      });
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-12">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Statistics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="bg-gradient-to-br from-blue-500/10 to-blue-600/10 border-blue-500/20">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground mb-1">Επισκευές ({selectedMonth === "all" ? "Συνολικά" : "Φιλτραρισμένες"})</p>
                <p className="text-3xl font-bold text-foreground">{statistics.totalRepairs}</p>
              </div>
              <div className="p-3 bg-blue-500/20 rounded-full">
                <Wrench className="h-6 w-6 text-blue-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-green-500/10 to-green-600/10 border-green-500/20">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground mb-1">Έσοδα ({selectedMonth === "all" ? "Συνολικά" : "Φιλτραρισμένα"})</p>
                <p className="text-3xl font-bold text-foreground">€{statistics.totalRevenue.toFixed(2)}</p>
              </div>
              <div className="p-3 bg-green-500/20 rounded-full">
                <Euro className="h-6 w-6 text-green-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-purple-500/10 to-purple-600/10 border-purple-500/20">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground mb-1">Μέσος Όρος</p>
                <p className="text-3xl font-bold text-foreground">
                  €{statistics.totalRepairs > 0 ? (statistics.totalRevenue / statistics.totalRepairs).toFixed(2) : "0.00"}
                </p>
              </div>
              <div className="p-3 bg-purple-500/20 rounded-full">
                <BarChart3 className="h-6 w-6 text-purple-600" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <Card className="bg-card border-border">
        <CardContent className="p-6">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Αναζήτηση (αριθμός, πελάτης, τηλέφωνο, συσκευή, IMEI)..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 bg-muted border-border"
              />
            </div>
            <Select value={selectedMonth} onValueChange={setSelectedMonth}>
              <SelectTrigger className="w-full md:w-[280px] bg-muted border-border">
                <Calendar className="h-4 w-4 mr-2" />
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {monthOptions.map(option => (
                  <SelectItem key={option.value} value={option.value}>
                    {option.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Repairs List */}
      <Card className="bg-card border-border">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <ClipboardList className="h-5 w-5" />
            Λίστα Επισκευών
            <Badge variant="secondary" className="ml-auto">
              {searchFilteredRepairs.length} Αποτελέσματα
            </Badge>
          </CardTitle>
        </CardHeader>
        <CardContent>
          {paginatedRepairs.length === 0 ? (
            <div className="text-center py-12 text-muted-foreground">
              <ClipboardList className="h-12 w-12 mx-auto mb-4 opacity-50" />
              <p>Δεν βρέθηκαν επισκευές</p>
            </div>
          ) : (
            <div className="space-y-4">
              {paginatedRepairs.map((repair) => (
                <Card key={repair.id} className="bg-muted/30 border-border hover:border-primary/30 transition-colors">
                  <CardContent className="p-4">
                    <div className="flex flex-col lg:flex-row lg:items-start gap-4">
                      {/* Main Info */}
                      <div className="flex-1 space-y-2">
                        <div className="flex items-start justify-between gap-2 flex-wrap">
                          <div className="flex items-center gap-2 flex-wrap">
                            <Badge variant="outline" className="font-mono">
                              {repair.repair_number}
                            </Badge>
                            {/* Receipt Type Badge */}
                            {repair.receipt_type === "delivery" ? (
                              <Badge variant="default" className="bg-green-600 hover:bg-green-700">
                                <FileOutput className="h-3 w-3 mr-1" />
                                Παράδοση
                              </Badge>
                            ) : (
                              <Badge variant="secondary">
                                <FileInput className="h-3 w-3 mr-1" />
                                Παραλαβή
                              </Badge>
                            )}
                          </div>
                          <span className="text-xs text-muted-foreground">
                            {new Date(repair.created_at).toLocaleString("el-GR", { dateStyle: 'short', timeStyle: 'short' })}
                          </span>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-1 text-sm">
                          <div>
                            <span className="text-muted-foreground">Πελάτης:</span>{" "}
                            <span className="font-medium">{repair.customer_name}</span>
                          </div>
                          <div>
                            <span className="text-muted-foreground">Τηλέφωνο:</span>{" "}
                            <span className="font-medium">{repair.phone}</span>
                          </div>
                          <div>
                            <span className="text-muted-foreground">Συσκευή:</span>{" "}
                            <span className="font-medium">{repair.device_model}</span>
                          </div>
                          <div>
                            <span className="text-muted-foreground">IMEI:</span>{" "}
                            <span className="font-mono text-xs">{repair.imei}</span>
                          </div>
                          <div>
                            <span className="text-muted-foreground">Κόστος:</span>{" "}
                            <span className="font-bold text-green-600">
                              €{(repair.repair_cost ?? 0).toFixed(2)}
                            </span>
                          </div>
                          <div>
                            <span className="text-muted-foreground">Εγγύηση:</span>{" "}
                            <span className="font-medium">{repair.warranty_duration}</span>
                          </div>
                          
                          {/* Invoice Reference */}
                          {repair.invoice_ref && (
                            <div className="col-span-2">
                              <span className="text-muted-foreground">ΤΠΥ/ΑΠΥ:</span>{" "}
                              <span className="font-medium text-blue-600">{repair.invoice_ref}</span>
                            </div>
                          )}
                        </div>

                        {/* Device Passcode - Technician View */}
                        {repair.device_passcode && (
                          <div className="mt-2 p-2 bg-amber-50/50 border border-amber-200 rounded-md">
                            <div className="flex items-center gap-2">
                              <Lock className="h-3 w-3 text-amber-600" />
                              <span className="text-xs font-medium text-amber-800">Κωδικός Συσκευής:</span>
                              <span className="text-xs font-mono font-bold text-amber-900">{repair.device_passcode}</span>
                            </div>
                          </div>
                        )}

                        {/* Logistics - Addresses with Google Maps */}
                        {(repair.pickup_address || repair.delivery_address) && (
                          <div className="mt-2 space-y-1">
                            {repair.pickup_address && (
                              <div className="flex items-start gap-2">
                                <MapPin className="h-3 w-3 text-blue-600 mt-0.5" />
                                <div className="flex-1">
                                  <span className="text-xs text-muted-foreground">Παραλαβή:</span>{" "}
                                  <a 
                                    href={createGoogleMapsLink(repair.pickup_address)}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-xs text-blue-600 hover:underline"
                                  >
                                    {repair.pickup_address}
                                  </a>
                                </div>
                              </div>
                            )}
                            {repair.delivery_address && (
                              <div className="flex items-start gap-2">
                                <MapPin className="h-3 w-3 text-green-600 mt-0.5" />
                                <div className="flex-1">
                                  <span className="text-xs text-muted-foreground">Παράδοση:</span>{" "}
                                  <a 
                                    href={createGoogleMapsLink(repair.delivery_address)}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-xs text-green-600 hover:underline"
                                  >
                                    {repair.delivery_address}
                                  </a>
                                </div>
                              </div>
                            )}
                          </div>
                        )}

                        {/* Internal Notes - Technician Only */}
                        {repair.internal_notes && (
                          <div className="mt-2 p-3 bg-purple-50/50 border border-purple-200 rounded-md">
                            <div className="flex items-start gap-2">
                              <div className="flex items-center gap-1">
                                <span className="text-xs font-semibold text-purple-800">🔒 Εσωτερικές Σημειώσεις:</span>
                              </div>
                            </div>
                            <p className="text-xs text-purple-900 mt-1 whitespace-pre-wrap">{repair.internal_notes}</p>
                          </div>
                        )}

                        {/* Technical Checks */}
                        <div className="flex flex-wrap gap-1 pt-2">
                          {Object.entries(checklistLabels).map(([key, label]) => {
                            const isChecked = repair[key as keyof Repair];
                            if (!isChecked) return null;
                            return (
                              <Badge
                                key={key}
                                variant="secondary"
                                className="text-xs bg-primary/10 text-primary border-primary/20"
                              >
                                <Wrench className="h-3 w-3 mr-1" />
                                {label}
                              </Badge>
                            );
                          })}
                        </div>
                      </div>

                      {/* Actions */}
                      <div className="flex lg:flex-col gap-2">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => handlePrint(repair)}
                          className="flex-1 lg:flex-none"
                          disabled={!repair.pdf_url}
                        >
                          <Printer className="h-4 w-4 lg:mr-2" />
                          <span className="hidden lg:inline">PDF</span>
                        </Button>
                        
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => onEditRepair?.(repair)}
                          className="flex-1 lg:flex-none"
                        >
                          <Pencil className="h-4 w-4 lg:mr-2" />
                          <span className="hidden lg:inline">Επεξεργασία</span>
                        </Button>

                        <AlertDialog>
                          <AlertDialogTrigger asChild>
                            <Button
                              variant="outline"
                              size="sm"
                              disabled={deletingId === repair.id}
                              className="flex-1 lg:flex-none text-destructive hover:text-destructive"
                            >
                              {deletingId === repair.id ? (
                                <Loader2 className="h-4 w-4 animate-spin" />
                              ) : (
                                <>
                                  <Trash2 className="h-4 w-4 lg:mr-2" />
                                  <span className="hidden lg:inline">Διαγραφή</span>
                                </>
                              )}
                            </Button>
                          </AlertDialogTrigger>
                          <AlertDialogContent>
                            <AlertDialogHeader>
                              <AlertDialogTitle>Επιβεβαίωση Διαγραφής</AlertDialogTitle>
                              <AlertDialogDescription>
                                Είστε σίγουροι ότι θέλετε να διαγράψετε αυτήν την επισκευή; Η ενέργεια δεν μπορεί να αναιρεθεί.
                              </AlertDialogDescription>
                            </AlertDialogHeader>
                            <AlertDialogFooter>
                              <AlertDialogCancel>Ακύρωση</AlertDialogCancel>
                              <AlertDialogAction onClick={() => handleDelete(repair.id)}>
                                Διαγραφή
                              </AlertDialogAction>
                            </AlertDialogFooter>
                          </AlertDialogContent>
                        </AlertDialog>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}

              {/* Pagination Controls */}
              {totalPages > 1 && (
                <div className="flex items-center justify-between pt-4 border-t">
                  <div className="text-sm text-muted-foreground">
                    Σελίδα {currentPage} από {totalPages}
                    <span className="ml-2">
                      ({searchFilteredRepairs.length} συνολικά)
                    </span>
                  </div>
                  
                  <div className="flex gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
                      disabled={currentPage === 1}
                    >
                      <ChevronLeft className="h-4 w-4 mr-1" />
                      Προηγούμενη
                    </Button>
                    
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))}
                      disabled={currentPage === totalPages}
                    >
                      Επόμενη
                      <ChevronRight className="h-4 w-4 ml-1" />
                    </Button>
                  </div>
                </div>
              )}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default RepairList;
