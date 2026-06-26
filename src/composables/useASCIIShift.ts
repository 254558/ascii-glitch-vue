/**
 * useASCIIShift - ASCII ripple animation composable
 *
 * Creates a wave ripple effect that scrambles characters on hover,
 * expanding outward from the cursor position.
 */
import { onMounted, onUnmounted, type Ref } from 'vue'

export interface ASCIIShiftOptions {
  /** Duration of each wave in ms */
  dur?: number
  /** Characters used for scrambling */
  chars?: string
  /** Whether to preserve space characters */
  preserveSpaces?: boolean
  /** Wave spread factor (higher = wider spread) */
  spread?: number
}

const WAVE_THRESH = 3
const CHAR_MULT = 3
const ANIM_STEP = 40
const WAVE_BUF = 5

interface Wave {
  startPos: number
  startTime: number
  id: number
}

export function useASCIIShift(elRef: Ref<HTMLElement | null>, options: ASCIIShiftOptions = {}) {
  const cfg = {
    dur: 600,
    chars: '.,·-─~+:;=*π""┐┌┘┴┬╗╔╝╚╬╠╣╩╦║░▒▓█▄▀▌▐■!?&#$@0123456789*',
    preserveSpaces: true,
    spread: 0.3,
    ...options,
  }

  let origTxt = ''
  let origChars: string[] = []
  let isAnim = false
  let cursorPos = 0
  let waves: Wave[] = []
  let animId: number | null = null
  let isHover = false
  let origW: number | null = null
  let el: HTMLElement | null = null

  function updateCursorPos(e: MouseEvent) {
    if (!el) return
    const rect = el.getBoundingClientRect()
    const x = e.clientX - rect.left
    const len = origTxt.length
    const pos = Math.round((x / rect.width) * len)
    cursorPos = Math.max(0, Math.min(pos, len - 1))
  }

  function startWave() {
    waves.push({
      startPos: cursorPos,
      startTime: Date.now(),
      id: Math.random(),
    })
    if (!isAnim) start()
  }

  function cleanupWaves(t: number) {
    waves = waves.filter((w) => t - w.startTime < cfg.dur)
  }

  function calcWaveEffect(charIdx: number, t: number): { shouldAnim: boolean; char: string } {
    let shouldAnim = false
    let resultChar = origChars[charIdx]

    for (const w of waves) {
      const age = t - w.startTime
      const prog = Math.min(age / cfg.dur, 1)
      const dist = Math.abs(charIdx - w.startPos)
      const maxDist = Math.max(w.startPos, origChars.length - w.startPos - 1)
      const rad = (prog * (maxDist + WAVE_BUF)) / cfg.spread

      if (dist <= rad) {
        shouldAnim = true
        const intens = Math.max(0, rad - dist)
        if (intens <= WAVE_THRESH && intens > 0) {
          const idx = (dist * CHAR_MULT + Math.floor(age / ANIM_STEP)) % cfg.chars.length
          resultChar = cfg.chars[idx]
        }
      }
    }

    return { shouldAnim, char: resultChar }
  }

  function genScrambledTxt(t: number) {
    return origChars
      .map((char, i) => {
        if (cfg.preserveSpaces && char === ' ') return ' '
        const res = calcWaveEffect(i, t)
        return res.shouldAnim ? res.char : char
      })
      .join('')
  }

  function stop() {
    if (!el) return
    el.textContent = origTxt
    el.classList.remove('as')
    if (origW !== null) {
      el.style.width = ''
      origW = null
    }
    isAnim = false
  }

  function start() {
    if (isAnim || !el) return
    if (origW === null) {
      origW = el.getBoundingClientRect().width
      el.style.width = `${origW}px`
    }
    isAnim = true
    el.classList.add('as')

    function animate() {
      const t = Date.now()
      cleanupWaves(t)
      if (waves.length === 0) {
        stop()
        return
      }
      if (el) el.textContent = genScrambledTxt(t)
      animId = requestAnimationFrame(animate)
    }

    animId = requestAnimationFrame(animate)
  }

  function handleEnter(e: MouseEvent) {
    isHover = true
    updateCursorPos(e)
    startWave()
  }

  function handleMove(e: MouseEvent) {
    if (!isHover) return
    const old = cursorPos
    updateCursorPos(e)
    if (cursorPos !== old) startWave()
  }

  function handleLeave() {
    isHover = false
  }

  function bindEvents() {
    el = elRef.value
    if (!el) return

    origTxt = el.textContent || ''
    origChars = origTxt.split('')

    el.addEventListener('mouseenter', handleEnter)
    el.addEventListener('mousemove', handleMove)
    el.addEventListener('mouseleave', handleLeave)
  }

  function unbindEvents() {
    if (!el) return
    el.removeEventListener('mouseenter', handleEnter)
    el.removeEventListener('mousemove', handleMove)
    el.removeEventListener('mouseleave', handleLeave)
    // Cleanup animation
    if (animId !== null) {
      cancelAnimationFrame(animId)
      animId = null
    }
    waves = []
    if (origW !== null) {
      el.style.width = ''
      origW = null
    }
    if (isAnim) {
      el.textContent = origTxt
      el.classList.remove('as')
      isAnim = false
    }
  }

  /**
   * Update the element's text content dynamically
   */
  function updateText(newText: string) {
    origTxt = newText
    origChars = newText.split('')
    if (!isAnim && el) el.textContent = newText
  }

  onMounted(() => {
    bindEvents()
  })

  onUnmounted(() => {
    unbindEvents()
  })

  return {
    updateText,
  }
}
