import { IconLink } from './link-icons.component';

// Verified social accounts per artist (matched by artist name). Add more { kind, url } entries as accounts turn up.
export const ARTIST_SOCIALS: Record<string, IconLink[]> = {
  'Ben Eisenberger': [
    { kind: 'instagram', url: 'https://www.instagram.com/beneisenberger/' },
    { kind: 'facebook', url: 'https://www.facebook.com/beneisenbergermusic' },
    { kind: 'x', url: 'https://x.com/beneisenberger' },
    { kind: 'youtube', url: 'https://www.youtube.com/@beneisenberger' },
    { kind: 'tiktok', url: 'https://www.tiktok.com/@beneisenberger' }
  ],
  'Tom Bartolomei': [
    { kind: 'instagram', url: 'https://www.instagram.com/tdbartolomei/' },
    { kind: 'facebook', url: 'https://www.facebook.com/tombartolomei' },
    { kind: 'x', url: 'https://x.com/tdbartolomei' }
  ],
  Hussies: [
    { kind: 'instagram', url: 'https://www.instagram.com/hussiesomaha/' },
    { kind: 'facebook', url: 'https://www.facebook.com/hussiesomaha' }
  ],
  'FiFi NoNo': [
    { kind: 'instagram', url: 'https://www.instagram.com/fifinonomaha/' },
    { kind: 'facebook', url: 'https://www.facebook.com/fifinonomaha' }
  ],
  'B.B. Sledge': [
    { kind: 'instagram', url: 'https://www.instagram.com/bbsledge/' },
    { kind: 'facebook', url: 'https://www.facebook.com/bbsledgebops' }
  ]
};
