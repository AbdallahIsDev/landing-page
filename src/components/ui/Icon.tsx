import { HugeiconsIcon } from "@hugeicons/react";
import type { IconSvgElement } from "@hugeicons/react";
import {
  Alert02Icon,
  Analytics01Icon,
  AnvilIcon,
  ArrowRight02Icon,
  ArrowUpRight01Icon,
  Award01Icon,
  Building03Icon,
  Calendar01Icon,
  Cancel01Icon,
  Certificate01Icon,
  ChartLineIcon,
  CheckmarkCircle01Icon,
  ChevronDownIcon,
  ClipboardIcon,
  CloudIcon,
  ConstructionIcon,
  CraneIcon,
  Database01Icon,
  DrillIcon,
  Exchange01Icon,
  FileValidationIcon,
  FlagIcon,
  GlobeIcon,
  HammerIcon,
  HardHatIcon,
  HeadsetIcon,
  Home01Icon,
  Invoice02Icon,
  Key01Icon,
  Layers01Icon,
  Linkedin01Icon,
  LockIcon,
  InstagramIcon,
  TwitterIcon,
  YoutubeIcon,
  Mail01Icon,
  MapPinIcon,
  Menu01Icon,
  Message02Icon,
  MixerIcon,
  Money02Icon,
  MountainIcon,
  Package01Icon,
  PencilIcon,
  PlayIcon,
  Plug01Icon,
  RainIcon,
  Robot01Icon,
  RulerIcon,
  Settings01Icon,
  Shield01Icon,
  SignalFull01Icon,
  SmartPhone01Icon,
  StarIcon,
  SunCloud01Icon,
  Target01Icon,
  Task01Icon,
  Timer01Icon,
  TractorIcon,
  TruckIcon,
  UserGroupIcon,
  Wallet03Icon,
  Wifi01Icon,
  Wrench01Icon,
} from "@hugeicons/core-free-icons";
import { cn } from "@/lib/cn";

/**
 * ICON SYSTEM — Hugeicons, Stroke Rounded (24×24 grid).
 *
 * Renderer:  @hugeicons/react
 * Icon data: @hugeicons/core-free-icons (5,400+ stroke-rounded icons)
 *
 * Every icon on the page flows through this registry with a fixed stroke
 * width so the whole page reads as one icon family. If an icon is missing
 * from the stroke-rounded set, it is noted in BUILD_SUMMARY.md — we never
 * silently swap in a different icon family.
 */

const registry = {
  alert: Alert02Icon,
  analytics: Analytics01Icon,
  anvil: AnvilIcon,
  arrowRight: ArrowRight02Icon,
  arrowUpRight: ArrowUpRight01Icon,
  award: Award01Icon,
  building: Building03Icon,
  calendar: Calendar01Icon,
  close: Cancel01Icon,
  certificate: Certificate01Icon,
  chart: ChartLineIcon,
  check: CheckmarkCircle01Icon,
  chevronDown: ChevronDownIcon,
  clipboard: ClipboardIcon,
  cloud: CloudIcon,
  construction: ConstructionIcon,
  crane: CraneIcon,
  database: Database01Icon,
  drill: DrillIcon,
  exchange: Exchange01Icon,
  file: FileValidationIcon,
  flag: FlagIcon,
  globe: GlobeIcon,
  hammer: HammerIcon,
  hardHat: HardHatIcon,
  headset: HeadsetIcon,
  home: Home01Icon,
  invoice: Invoice02Icon,
  key: Key01Icon,
  layers: Layers01Icon,
  linkedin: Linkedin01Icon,
  lock: LockIcon,
  instagram: InstagramIcon,
  twitter: TwitterIcon,
  youtube: YoutubeIcon,
  mail: Mail01Icon,
  mapPin: MapPinIcon,
  menu: Menu01Icon,
  message: Message02Icon,
  mixer: MixerIcon,
  money: Money02Icon,
  mountain: MountainIcon,
  package: Package01Icon,
  pencil: PencilIcon,
  play: PlayIcon,
  plug: Plug01Icon,
  rain: RainIcon,
  robot: Robot01Icon,
  ruler: RulerIcon,
  settings: Settings01Icon,
  shield: Shield01Icon,
  signal: SignalFull01Icon,
  smartphone: SmartPhone01Icon,
  star: StarIcon,
  sunCloud: SunCloud01Icon,
  target: Target01Icon,
  task: Task01Icon,
  timer: Timer01Icon,
  tractor: TractorIcon,
  truck: TruckIcon,
  users: UserGroupIcon,
  wallet: Wallet03Icon,
  wifi: Wifi01Icon,
  wrench: Wrench01Icon,
} as const;

export type IconName = keyof typeof registry;

/** Consistent stroke weight across every instance (Hugeicons default is 1.5). */
export const ICON_STROKE = 1.75;

interface IconProps {
  name: IconName;
  size?: number;
  strokeWidth?: number;
  className?: string;
}

export function Icon({ name, size = 20, strokeWidth = ICON_STROKE, className }: IconProps) {
  const icon = registry[name] as IconSvgElement;
  return (
    <HugeiconsIcon
      icon={icon}
      size={size}
      strokeWidth={strokeWidth}
      className={cn("shrink-0", className)}
      aria-hidden="true"
    />
  );
}
