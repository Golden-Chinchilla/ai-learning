type ToneStep = {
  frequency: number
  duration: number
  type?: OscillatorType
  gain?: number
}

class AudioEngine {
  private context: AudioContext | null = null

  private getContext() {
    if (typeof window === 'undefined') {
      return null
    }

    const AudioContextCtor = window.AudioContext
    if (!AudioContextCtor) {
      return null
    }

    if (!this.context) {
      this.context = new AudioContextCtor()
    }

    return this.context
  }

  unlock() {
    const context = this.getContext()
    if (!context) {
      return
    }

    if (context.state === 'suspended') {
      void context.resume()
    }
  }

  private playSequence(steps: ToneStep[], volume = 0.05) {
    const context = this.getContext()
    if (!context) {
      return
    }

    this.unlock()

    let cursor = context.currentTime + 0.01

    for (const step of steps) {
      const oscillator = context.createOscillator()
      const gainNode = context.createGain()

      oscillator.type = step.type ?? 'sine'
      oscillator.frequency.setValueAtTime(step.frequency, cursor)

      gainNode.gain.setValueAtTime(0.0001, cursor)
      gainNode.gain.exponentialRampToValueAtTime(
        (step.gain ?? 1) * volume,
        cursor + 0.02,
      )
      gainNode.gain.exponentialRampToValueAtTime(
        0.0001,
        cursor + step.duration,
      )

      oscillator.connect(gainNode)
      gainNode.connect(context.destination)

      oscillator.start(cursor)
      oscillator.stop(cursor + step.duration)

      cursor += step.duration * 0.7
    }
  }

  playTap() {
    this.playSequence([{ frequency: 420, duration: 0.08, type: 'triangle' }], 0.04)
  }

  playHover() {
    this.playSequence([{ frequency: 560, duration: 0.05, type: 'sine' }], 0.02)
  }

  playStart() {
    this.playSequence(
      [
        { frequency: 392, duration: 0.09, type: 'triangle' },
        { frequency: 523.25, duration: 0.12, type: 'triangle' },
      ],
      0.045,
    )
  }

  playApproaching() {
    this.playSequence(
      [
        { frequency: 440, duration: 0.06, type: 'sine' },
        { frequency: 554.37, duration: 0.08, type: 'sine' },
      ],
      0.025,
    )
  }

  playLock() {
    this.playSequence(
      [
        { frequency: 659.25, duration: 0.06, type: 'triangle' },
        { frequency: 783.99, duration: 0.09, type: 'triangle' },
      ],
      0.035,
    )
  }

  playSuccess() {
    this.playSequence(
      [
        { frequency: 523.25, duration: 0.09, type: 'triangle' },
        { frequency: 659.25, duration: 0.1, type: 'triangle' },
        { frequency: 783.99, duration: 0.14, type: 'triangle' },
      ],
      0.05,
    )
  }

  playError() {
    this.playSequence(
      [
        { frequency: 320, duration: 0.1, type: 'sawtooth', gain: 0.8 },
        { frequency: 250, duration: 0.12, type: 'sawtooth', gain: 0.75 },
      ],
      0.035,
    )
  }
}

export const audioEngine = new AudioEngine()
