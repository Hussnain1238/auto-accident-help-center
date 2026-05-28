import {
  BedIcon,
  BriefcaseIcon,
  CarIcon,
  MapMarkedIcon,
  ReactIcon,
  UserIcon,
} from "@/components/ui/Icon";
import type { ComponentType, SVGProps } from "react";

export type Treat = {
  icon: ComponentType<SVGProps<SVGSVGElement>>;
  label: string;
  href: string;
  ariaLabel: string;
};

/** Cards in the homepage "Who Auto Accident Help Center Treats" section. */
export const whoWeTreat: Treat[] = [
  { icon: CarIcon, label: "Car accident injuries", href: "/car-accident-injuries", ariaLabel: "Car accident injuries" },
  { icon: UserIcon, label: "Personal injury cases", href: "/back-pain-after-an-accident", ariaLabel: "Personal injury cases" },
  { icon: BriefcaseIcon, label: "Work-related injuries", href: "/work-injury-treatment", ariaLabel: "Work-related injuries" },
  { icon: BedIcon, label: "Slip & fall injuries", href: "/whiplash-after-a-crash", ariaLabel: "Slip & fall injuries" },
  { icon: ReactIcon, label: "Attorney-referred injury patients", href: "/what-to-do-after-a-car-accident", ariaLabel: "Attorney-referred injury patients" },
  { icon: MapMarkedIcon, label: "Michigan No-Fault (PIP) cases", href: "/michigan-no-fault-pip-medical-care", ariaLabel: "Michigan No-Fault (PIP) cases" },
];
