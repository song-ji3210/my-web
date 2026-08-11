export type AccentColor = 'accent-warm' | 'accent-cool';

export type PlatformIconName = 'video' | 'music' | 'tv' | 'book';

export interface Platform {
  id: string;
  name: string;
  label: string;
  url: string;
  icon: PlatformIconName;
  color: AccentColor;
}

export interface WechatPublic {
  name: string;
  label: string;
  qrcodePath: string;
  color: AccentColor;
}
