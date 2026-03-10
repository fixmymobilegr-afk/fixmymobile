import { Label } from "@/components/ui/label";
import {
  Smartphone,
  Battery,
  PlugZap,
  Camera,
  Video,
  Fingerprint,
  ScanFace,
  Volume2,
  Wifi,
  Bluetooth,
  ToggleLeft,
  Mic,
  Eye,
  Droplets,
  Ear,
} from "lucide-react";

export interface ChecklistState {
  check_screen: boolean;
  check_battery: boolean;
  check_charging_port: boolean;
  check_front_camera: boolean;
  check_rear_camera: boolean;
  check_faceid: boolean;
  check_touchid: boolean;
  check_earpiece: boolean;
  check_speakers: boolean;
  check_wifi: boolean;
  check_bluetooth: boolean;
  check_buttons: boolean;
  check_microphones: boolean;
  check_proximity_sensor: boolean;
  check_liquid_contact: boolean;
}

export const defaultChecklist: ChecklistState = {
  check_screen: false,
  check_battery: false,
  check_charging_port: false,
  check_front_camera: false,
  check_rear_camera: false,
  check_faceid: false,
  check_touchid: false,
  check_earpiece: false,
  check_speakers: false,
  check_wifi: false,
  check_bluetooth: false,
  check_buttons: false,
  check_microphones: false,
  check_proximity_sensor: false,
  check_liquid_contact: false,
};

const checklistItems: { key: keyof ChecklistState; label: string; icon: React.ElementType }[] = [
  { key: "check_screen", label: "ÎŸÎ¸ÏŒÎ½Î·", icon: Smartphone },
  { key: "check_battery", label: "ÎœÏ€Î±Ï„Î±ÏÎ¯Î±", icon: Battery },
  { key: "check_charging_port", label: "Î˜ÏÏÎ± Î¦ÏŒÏÏ„Î¹ÏƒÎ·Ï‚", icon: PlugZap },
  { key: "check_front_camera", label: "ÎœÏ€ÏÎ¿ÏƒÏ„Î¹Î½Î® ÎšÎ¬Î¼ÎµÏÎ±", icon: Camera },
  { key: "check_rear_camera", label: "Î Î¯ÏƒÏ‰ ÎšÎ¬Î¼ÎµÏÎ±", icon: Video },
  { key: "check_faceid", label: "Face ID", icon: ScanFace },
  { key: "check_touchid", label: "Touch ID", icon: Fingerprint },
  { key: "check_earpiece", label: "Î‘ÎºÎ¿Ï…ÏƒÏ„Î¹ÎºÏŒ", icon: Ear },
  { key: "check_speakers", label: "Î—Ï‡ÎµÎ¯Î±", icon: Volume2 },
  { key: "check_wifi", label: "Wi-Fi", icon: Wifi },
  { key: "check_bluetooth", label: "Bluetooth", icon: Bluetooth },
  { key: "check_buttons", label: "ÎšÎ¿Ï…Î¼Ï€Î¹Î¬", icon: ToggleLeft },
  { key: "check_microphones", label: "ÎœÎ¹ÎºÏÏŒÏ†Ï‰Î½Î±", icon: Mic },
  { key: "check_proximity_sensor", label: "Î‘Î¹ÏƒÎ¸Î·Ï„Î®ÏÎ±Ï‚ Î•Î³Î³ÏÏ„Î·Ï„Î±Ï‚", icon: Eye },
  { key: "check_liquid_contact", label: "Î•Ï€Î±Ï†Î® Î¼Îµ Ï…Î³ÏÎ¬", icon: Droplets },
];

interface TechnicalChecklistProps {
  checklist: ChecklistState;
  onChange: (checklist: ChecklistState) => void;
}

const TechnicalChecklist = ({ checklist, onChange }: TechnicalChecklistProps) => {
  const handleToggle = (key: keyof ChecklistState) => {
    onChange({ ...checklist, [key]: !checklist[key] });
  };

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
      {checklistItems.map(({ key, label, icon: Icon }) => (
        <div
          key={key}
          className={`flex items-center gap-3 p-3 rounded-lg border cursor-pointer transition-all duration-200 ${
            checklist[key]
              ? "border-primary/50 bg-primary/5"
              : "border-border bg-muted/30 hover:border-border/80"
          }`}
          onClick={() => handleToggle(key)}
        >
          <input
            type="checkbox"
            checked={checklist[key]}
            onChange={() => {}} // Handled by div click
            className="w-4 h-4 rounded border-gray-300 text-primary focus:ring-primary accent-primary pointer-events-none"
          />
          <Icon className={`h-4 w-4 flex-shrink-0 ${checklist[key] ? "text-primary" : "text-muted-foreground"}`} />
          <span className={`text-sm ${checklist[key] ? "text-foreground" : "text-muted-foreground"}`}>
            {label}
          </span>
        </div>
      ))}
    </div>
  );
};

export default TechnicalChecklist;
