import { KEY_SOUND_URL_PREFIX, SOUND_URL_PREFIX, keySoundResources } from '@/resources/soundResource'
import { hintSoundsConfigAtom, keySoundsConfigAtom } from '@/store'
import noop from '@/utils/noop'
import { useAtomValue, useSetAtom } from 'jotai'
import { useEffect, useState } from 'react'
import useSound from 'use-sound'

export type PlayFunction = ReturnType<typeof useSound>[0]

export default function useKeySound(): [PlayFunction, PlayFunction, PlayFunction] {
  const { isOpen: isKeyOpen, isOpenClickSound, volume: keyVolume, resource: keyResource } = useAtomValue(keySoundsConfigAtom)
  const setKeySoundsConfig = useSetAtom(keySoundsConfigAtom)
  const { isOpen: isHintOpen, isOpenWrongSound, isOpenCorrectSound, volume: hintVolume, wrongResource, correctResource } =
    useAtomValue(hintSoundsConfigAtom)

  // 防止 filename 未定义导致报错
  const defaultKeySoundResource = keySoundResources.find((item) => item.key === 'Default') || keySoundResources[0]
  const safeKeyResource = keyResource?.filename ? keyResource : defaultKeySoundResource
  const safeWrongResource = wrongResource?.filename ? wrongResource : { filename: 'wrong.mp3' }
  const safeCorrectResource = correctResource?.filename ? correctResource : { filename: 'right.mp3' }

  const [keySoundUrl, setKeySoundUrl] = useState(`${KEY_SOUND_URL_PREFIX}${safeKeyResource.filename}`)

  useEffect(() => {
    if (!keySoundResources.some((item) => item.filename === safeKeyResource.filename && item.key === safeKeyResource.key)) {
      setKeySoundUrl(`${KEY_SOUND_URL_PREFIX}${defaultKeySoundResource.filename}`)
      setKeySoundsConfig((prev) => ({ ...prev, resource: defaultKeySoundResource }))
    }
  }, [safeKeyResource, defaultKeySoundResource, setKeySoundsConfig])

  const [playClickSound] = useSound(keySoundUrl, {
    volume: keyVolume,
    interrupt: true,
  })
  const [playWrongSound] = useSound(`${SOUND_URL_PREFIX}${safeWrongResource.filename}`, {
    volume: hintVolume,
    interrupt: true,
  })
  const [playCorrectSound] = useSound(`${SOUND_URL_PREFIX}${safeCorrectResource.filename}`, {
    volume: hintVolume,
    interrupt: true,
  })

  return [
    isKeyOpen && isOpenClickSound ? playClickSound : noop,
    isHintOpen && isOpenWrongSound ? playWrongSound : noop,
    isHintOpen && isOpenCorrectSound ? playCorrectSound : noop,
  ]
}
