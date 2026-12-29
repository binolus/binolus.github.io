import { Boxes, Gauge, HardDrive, HeartPulse, Play, Puzzle, Snowflake, Zap, type LucideIcon } from 'lucide-react'

// Satu ikon per proyek; dipakai bersama oleh Hero Command Hub dan grid proyek.
export const projectIcons: Record<string, LucideIcon> = {
  'bino-morphe-patch': Puzzle,
  librecan: Zap,
  'catat-sehat': HeartPulse,
  'ev-speed': Gauge,
  'yahya-drive': HardDrive,
  'midea-ac-monitor': Snowflake,
  pockettube: Play,
}

export const fallbackProjectIcon = Boxes
