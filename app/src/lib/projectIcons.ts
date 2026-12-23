import { Boxes, Code, Gauge, HardDrive, HeartPulse, Map, Play, Puzzle, Snowflake, Watch, type LucideIcon } from 'lucide-react'

// One icon per project key; shared by the project grid and the hero mock.
export const projectIcons: Record<string, LucideIcon> = {
  'catat-sehat': HeartPulse,
  'ev-speed': Gauge,
  'ev-maps': Map,
  'real-link': Watch,
  'bino-morphe-patch': Puzzle,
  'midea-ac-monitor': Snowflake,
  'yahya-drive': HardDrive,
  pockettube: Play,
  'media-service-core': Code,
  'shared-modules': Boxes,
}

export const fallbackProjectIcon = Boxes
