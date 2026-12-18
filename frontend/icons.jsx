import { Bot, Server, Monitor, FlaskConical, Gem, Mic, Armchair, Brain, Activity, MessageSquare, Wrench, MapPin, FileText, Mail, Zap, Link2, Stethoscope, Lock } from 'lucide-react'

const MAP = {
  bot: Bot, server: Server, monitor: Monitor, lab: FlaskConical, gem: Gem, mic: Mic,
  chair: Armchair, brain: Brain, chart: Activity, chat: MessageSquare, tool: Wrench,
  pin: MapPin, file: FileText, mail: Mail, zap: Zap, link: Link2, health: Stethoscope, lock: Lock,
}

export default function Icon({ name, size = 20, ...rest }) {
  const C = MAP[name]
  if (C) return <C size={size} strokeWidth={1.8} aria-hidden="true" {...rest} />
  return <span style={{ fontSize: size, lineHeight: 1 }}>{name}</span>
}