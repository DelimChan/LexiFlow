import type { LanguagePronunciationMap, SoundResource } from '@/typings'

export const SOUND_URL_PREFIX = REACT_APP_DEPLOY_ENV === 'pages' ? '/LexiFlow/sounds/' : './sounds/'
export const KEY_SOUND_URL_PREFIX = SOUND_URL_PREFIX + 'key-sound/'

/**
 * the Mechanical keyboard sound from https://github.com/tplai/kbsim
 * 
 * 注意: import.meta.glob 无法扫描 public/ 目录下的文件（Vite 限制），
 * 所以这里改为手动列出音效文件列表
 */
export const keySoundResources: SoundResource[] = [
  { key: 'Default', name: 'Default', filename: 'Default.wav' },
  { key: 'Alpacas', name: 'Alpacas', filename: 'Alpacas.mp3' },
  { key: 'Buckling Spring', name: 'Buckling Spring', filename: 'Buckling Spring.mp3' },
  { key: 'Cherry MX Blacks', name: 'Cherry MX Blacks', filename: 'Cherry MX Blacks.mp3' },
  { key: 'Cherry MX Blues', name: 'Cherry MX Blues', filename: 'Cherry MX Blues.mp3' },
  { key: 'Cherry MX Browns', name: 'Cherry MX Browns', filename: 'Cherry MX Browns.mp3' },
  { key: 'Gateron Black Inks', name: 'Gateron Black Inks', filename: 'Gateron Black Inks.mp3' },
  { key: 'Gateron Red Inks', name: 'Gateron Red Inks', filename: 'Gateron Red Inks.mp3' },
  { key: 'Holy Pandas', name: 'Holy Pandas', filename: 'Holy Pandas.mp3' },
  { key: 'Kailh Box Navies', name: 'Kailh Box Navies', filename: 'Kailh Box Navies.mp3' },
  { key: 'NovelKeys Creams', name: 'NovelKeys Creams', filename: 'NovelKeys Creams.mp3' },
  { key: 'SKCM Blue Alps', name: 'SKCM Blue Alps', filename: 'SKCM Blue Alps.mp3' },
].sort((a, b) => {
  if (a.key === 'Default') return -1
  if (b.key === 'Default') return 1
  return a.key.localeCompare(b.key)
})

export const wrongSoundResources: SoundResource[] = [{ key: '1', name: '声音1', filename: 'beep.wav' }]
export const correctSoundResources: SoundResource[] = [{ key: '1', name: '声音1', filename: 'correct.wav' }]

export const LANG_PRON_MAP: LanguagePronunciationMap = {
  en: {
    defaultPronIndex: 0,
    pronunciation: [
      { name: '美音', pron: 'us' },
      { name: '英音', pron: 'uk' },
    ],
  },
  code: {
    defaultPronIndex: 0,
    pronunciation: [
      { name: '美音', pron: 'us' },
      { name: '英音', pron: 'uk' },
    ],
  },
  de: {
    defaultPronIndex: 0,
    pronunciation: [{ name: '德语', pron: 'de' }],
  },
  romaji: {
    defaultPronIndex: 0,
    pronunciation: [{ name: '罗马音', pron: 'romaji' }],
  },
  hapin: {
    defaultPronIndex: 0,
    pronunciation: [{ name: '哈拼', pron: 'hapin' }],
  },
  zh: {
    defaultPronIndex: 0,
    pronunciation: [{ name: '普通话', pron: 'zh' }],
  },
  ja: {
    defaultPronIndex: 0,
    pronunciation: [{ name: '日语', pron: 'ja' }],
  },
  kk: {
    defaultPronIndex: 0,
    pronunciation: [{ name: '哈萨克语', pron: 'kk' }],
  },
  id: {
    defaultPronIndex: 0,
    pronunciation: [{ name: '印尼语', pron: 'id' }],
  },
}
