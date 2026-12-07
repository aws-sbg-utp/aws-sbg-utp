import type { CHANNELS } from '../../data/content'

export function SocialIcon({ channel }: { channel: typeof CHANNELS[number]['id'] }) {
  return <img src={`/assets/icons/social/${channel}.png`} width="24" height="24" alt="" />
}
