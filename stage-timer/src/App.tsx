import React, { useState, useEffect, useCallback, useRef, createContext, useContext } from 'react'
import { Play, Pause, Square, RotateCcw, Settings, Maximize, Clock, Timer as TimerIcon, StopCircle, Moon, Sun, MessageSquare, X } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { Switch } from '@/components/ui/switch'
import { Input } from '@/components/ui/input'
import { Progress } from '@/components/ui/progress'
import { Slider } from '@/components/ui/slider'
import { Textarea } from '@/components/ui/textarea'
import './App.css'

type TimerType = 'countdown' | 'countup' | 'clock'

interface TimerConfig {
  id: string
  type: TimerType
  name: string
  duration: number
  showHundredths: boolean
  audioEnabled: boolean
  audioVolume: number
}

interface TimerContextType {
  timers: TimerConfig[]
  updateTimer: (config: TimerConfig) => void
  activeTimerId: string
  setActiveTimerId: (id: string) => void
  isDarkMode: boolean
  toggleDarkMode: () => void
  message: string
  setMessage: (message: string) => void
  showMessage: boolean
  setShowMessage: (show: boolean) => void
}

const TimerContext = createContext<TimerContextType | null>(null)

const useTimerContext = () => {
  const context = useContext(TimerContext)
  if (!context) {
    throw new Error('useTimerContext must be used within TimerProvider')
  }
  return context
}

const useTimer = (initialTime: number = 0) => {
  const [time, setTime] = useState(initialTime)
  const [isRunning, setIsRunning] = useState(false)
  const startTimeRef = useRef<number>(0)
  const pausedTimeRef = useRef<number>(0)
  const animationFrameRef = useRef<number>()

  const updateTime = useCallback(() => {
    if (isRunning) {
      const now = performance.now()
      const elapsed = now - startTimeRef.current
      setTime(pausedTimeRef.current + elapsed)
      animationFrameRef.current = requestAnimationFrame(updateTime)
    }
  }, [isRunning])

  const start = useCallback(() => {
    if (!isRunning) {
      startTimeRef.current = performance.now()
      setIsRunning(true)
    }
  }, [isRunning])

  const pause = useCallback(() => {
    if (isRunning) {
      setIsRunning(false)
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current)
      }
      pausedTimeRef.current = time
    }
  }, [isRunning, time])

  const reset = useCallback(() => {
    setIsRunning(false)
    if (animationFrameRef.current) {
      cancelAnimationFrame(animationFrameRef.current)
    }
    setTime(initialTime)
    pausedTimeRef.current = initialTime
  }, [initialTime])

  const stop = useCallback(() => {
    setIsRunning(false)
    if (animationFrameRef.current) {
      cancelAnimationFrame(animationFrameRef.current)
    }
    setTime(0)
    pausedTimeRef.current = 0
  }, [])

  useEffect(() => {
    if (isRunning) {
      animationFrameRef.current = requestAnimationFrame(updateTime)
    }
    return () => {
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current)
      }
    }
  }, [isRunning, updateTime])

  return { time, isRunning, start, pause, reset, stop }
}

const formatTime = (milliseconds: number, showHundredths: boolean = false): string => {
  const totalSeconds = Math.floor(milliseconds / 1000)
  const minutes = Math.floor(totalSeconds / 60)
  const seconds = totalSeconds % 60
  const hundredths = Math.floor((milliseconds % 1000) / 10)

  const timeString = `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`
  
  if (showHundredths) {
    return `${timeString}.${hundredths.toString().padStart(2, '0')}`
  }
  
  return timeString
}

const getCurrentTimeOfDay = (): string => {
  const now = new Date()
  const hours = now.getHours().toString().padStart(2, '0')
  const minutes = now.getMinutes().toString().padStart(2, '0')
  return `${hours}:${minutes}`
}

const createAudioContext = (): AudioContext | null => {
  try {
    return new (window.AudioContext || (window as any).webkitAudioContext)()
  } catch {
    return null
  }
}

const Timer: React.FC<{ config: TimerConfig }> = ({ config }) => {
  const { updateTimer, isDarkMode, toggleDarkMode, message, setMessage, showMessage, setShowMessage } = useTimerContext()
  const { time, isRunning, start, pause, reset, stop } = useTimer()
  const [isFullscreen, setIsFullscreen] = useState(false)
  const [settingsOpen, setSettingsOpen] = useState(false)
  const [clockTime, setClockTime] = useState(getCurrentTimeOfDay())
  const audioContextRef = useRef<AudioContext | null>(null)
  const [messageInput, setMessageInput] = useState('')

  useEffect(() => {
    const interval = setInterval(() => {
      if (config.type === 'clock') {
        setClockTime(getCurrentTimeOfDay())
      }
    }, 1000)
    return () => clearInterval(interval)
  }, [config.type])

  useEffect(() => {
    if (config.type === 'countdown' && config.audioEnabled && time >= config.duration * 1000) {
      playNotification()
      pause()
    }
  }, [time, config.duration, config.audioEnabled, config.type, pause])

  const playNotification = useCallback(() => {
    if (!audioContextRef.current) {
      audioContextRef.current = createAudioContext()
    }
    
    if (audioContextRef.current) {
      const oscillator = audioContextRef.current.createOscillator()
      const gainNode = audioContextRef.current.createGain()
      
      oscillator.connect(gainNode)
      gainNode.connect(audioContextRef.current.destination)
      
      oscillator.frequency.setValueAtTime(800, audioContextRef.current.currentTime)
      gainNode.gain.setValueAtTime(config.audioVolume / 100, audioContextRef.current.currentTime)
      
      oscillator.start()
      oscillator.stop(audioContextRef.current.currentTime + 0.2)
    }
  }, [config.audioVolume])

  useEffect(() => {
    const handleKeyPress = (event: KeyboardEvent) => {
      if (showMessage) return
      
      switch (event.code) {
        case 'Space':
          event.preventDefault()
          if (isRunning) {
            pause()
          } else {
            start()
          }
          break
        case 'KeyR':
          event.preventDefault()
          reset()
          break
        case 'Escape':
          event.preventDefault()
          if (isFullscreen) {
            document.exitFullscreen()
          } else {
            stop()
          }
          break
      }
    }

    window.addEventListener('keydown', handleKeyPress)
    return () => window.removeEventListener('keydown', handleKeyPress)
  }, [isRunning, start, pause, reset, stop, isFullscreen, showMessage])

  const toggleFullscreen = useCallback(() => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen()
    } else {
      document.exitFullscreen()
    }
  }, [])

  useEffect(() => {
    const handleFullscreenChange = () => {
      setIsFullscreen(!!document.fullscreenElement)
    }

    document.addEventListener('fullscreenchange', handleFullscreenChange)
    return () => document.removeEventListener('fullscreenchange', handleFullscreenChange)
  }, [])

  const getDisplayTime = (): string => {
    switch (config.type) {
      case 'countdown':
        const remaining = Math.max(0, config.duration * 1000 - time)
        return formatTime(remaining, config.showHundredths)
      case 'countup':
        return formatTime(time, config.showHundredths)
      case 'clock':
        return clockTime
      default:
        return '00:00'
    }
  }

  const getProgress = (): number => {
    if (config.type === 'countdown') {
      return Math.min(100, (time / (config.duration * 1000)) * 100)
    }
    return 0
  }

  const handleDurationChange = (minutes: number) => {
    updateTimer({ ...config, duration: minutes * 60 })
  }

  const handleShowMessage = () => {
    if (messageInput.trim()) {
      setMessage(messageInput)
      setShowMessage(true)
    }
  }

  if (isFullscreen) {
    return (
      <div className={`fixed inset-0 flex items-center justify-center ${isDarkMode ? 'bg-gray-900 text-white' : 'bg-white text-black'}`}>
        <div className="text-center">
          <div className="text-9xl font-mono font-bold mb-8">
            {getDisplayTime()}
          </div>
          {config.type === 'countdown' && (
            <Progress value={getProgress()} className="w-96 h-4 mx-auto" />
          )}
        </div>
      </div>
    )
  }

  return (
    <div className={`min-h-screen p-4 ${isDarkMode ? 'bg-gray-900 text-white' : 'bg-gray-50 text-black'}`}>
      <Card className={`max-w-2xl mx-auto ${isDarkMode ? 'bg-gray-800 border-gray-700' : ''}`}>
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle className="flex items-center gap-2">
            {config.type === 'countdown' && <TimerIcon className="h-5 w-5" />}
            {config.type === 'countup' && <StopCircle className="h-5 w-5" />}
            {config.type === 'clock' && <Clock className="h-5 w-5" />}
            {config.name}
          </CardTitle>
          <div className="flex gap-2">
            <Button 
              variant="outline" 
              size="icon" 
              onClick={toggleDarkMode}
              className="relative"
            >
              {isDarkMode ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </Button>
            <Dialog open={settingsOpen} onOpenChange={setSettingsOpen}>
              <DialogTrigger asChild>
                <Button variant="outline" size="icon">
                  <Settings className="h-4 w-4" />
                </Button>
              </DialogTrigger>
              <DialogContent className={isDarkMode ? 'bg-gray-800 border-gray-700' : ''}>
                <DialogHeader>
                  <DialogTitle>Timer Settings</DialogTitle>
                </DialogHeader>
                <div className="space-y-6">
                  {config.type === 'countdown' && (
                    <div className="space-y-2">
                      <label className="text-sm font-medium">Duration (minutes)</label>
                      <div className="flex gap-2 items-center">
                        <Input
                          type="number"
                          value={config.duration / 60}
                          onChange={(e) => handleDurationChange(Number(e.target.value))}
                          className="w-20"
                        />
                        <span className="text-sm text-gray-500">minutes</span>
                      </div>
                    </div>
                  )}
                  
                  <div className="flex items-center justify-between">
                    <label className="text-sm font-medium">Show hundredths</label>
                    <Switch
                      checked={config.showHundredths}
                      onCheckedChange={(checked) => updateTimer({ ...config, showHundredths: checked })}
                    />
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <label className="text-sm font-medium">Audio notifications</label>
                    <Switch
                      checked={config.audioEnabled}
                      onCheckedChange={(checked) => updateTimer({ ...config, audioEnabled: checked })}
                    />
                  </div>
                  
                  {config.audioEnabled && (
                    <div className="space-y-2">
                      <label className="text-sm font-medium">Volume</label>
                      <Slider
                        value={[config.audioVolume]}
                        onValueChange={([value]) => updateTimer({ ...config, audioVolume: value })}
                        max={100}
                        step={1}
                        className="w-full"
                      />
                    </div>
                  )}
                </div>
              </DialogContent>
            </Dialog>
            <Button variant="outline" size="icon" onClick={toggleFullscreen}>
              <Maximize className="h-4 w-4" />
            </Button>
          </div>
        </CardHeader>
        
        <CardContent className="space-y-6">
          <div className="text-center">
            <div className="text-8xl font-mono font-bold mb-4">
              {getDisplayTime()}
            </div>
            
            {config.type === 'countdown' && (
              <Progress value={getProgress()} className="w-full h-2 mb-6" />
            )}
            
            <div className="flex justify-center gap-4 mb-6">
              <Button
                onClick={isRunning ? pause : start}
                size="lg"
                className="flex items-center gap-2"
                disabled={config.type === 'clock'}
              >
                {isRunning ? <Pause className="h-5 w-5" /> : <Play className="h-5 w-5" />}
                {isRunning ? 'Pause' : 'Start'}
              </Button>
              
              <Button
                onClick={reset}
                variant="outline"
                size="lg"
                className="flex items-center gap-2"
                disabled={config.type === 'clock'}
              >
                <RotateCcw className="h-5 w-5" />
                Reset
              </Button>
              
              <Button
                onClick={stop}
                variant="destructive"
                size="lg"
                className="flex items-center gap-2"
                disabled={config.type === 'clock'}
              >
                <Square className="h-5 w-5" />
                Stop
              </Button>
            </div>

            <div className="space-y-4">
              <div className="flex gap-2">
                <Textarea
                  placeholder="Enter message to display..."
                  value={messageInput}
                  onChange={(e) => setMessageInput(e.target.value)}
                  className="flex-1"
                  rows={2}
                />
                <Button
                  onClick={handleShowMessage}
                  disabled={!messageInput.trim()}
                  className="flex items-center gap-2"
                >
                  <MessageSquare className="h-4 w-4" />
                  Show
                </Button>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {showMessage && (
        <div className="fixed inset-0 bg-black bg-opacity-90 flex items-center justify-center z-50">
          <div className="text-center p-8 max-w-4xl">
            <Button
              onClick={() => setShowMessage(false)}
              variant="outline"
              size="icon"
              className="absolute top-4 right-4 bg-white text-black hover:bg-gray-200"
            >
              <X className="h-4 w-4" />
            </Button>
            <div className="text-6xl md:text-8xl font-bold text-white break-words">
              {message}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

const TimerProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [timers, setTimers] = useState<TimerConfig[]>(() => {
    const saved = localStorage.getItem('stage-timer-configs')
    if (saved) {
      try {
        return JSON.parse(saved)
      } catch {
        return [
          {
            id: 'countdown',
            type: 'countdown',
            name: 'Countdown Timer',
            duration: 300,
            showHundredths: false,
            audioEnabled: true,
            audioVolume: 50
          },
          {
            id: 'countup',
            type: 'countup',
            name: 'Countup Timer',
            duration: 0,
            showHundredths: false,
            audioEnabled: false,
            audioVolume: 50
          },
          {
            id: 'clock',
            type: 'clock',
            name: 'Clock',
            duration: 0,
            showHundredths: false,
            audioEnabled: false,
            audioVolume: 50
          }
        ]
      }
    }
    return [
      {
        id: 'countdown',
        type: 'countdown',
        name: 'Countdown Timer',
        duration: 300,
        showHundredths: false,
        audioEnabled: true,
        audioVolume: 50
      },
      {
        id: 'countup',
        type: 'countup',
        name: 'Countup Timer',
        duration: 0,
        showHundredths: false,
        audioEnabled: false,
        audioVolume: 50
      },
      {
        id: 'clock',
        type: 'clock',
        name: 'Clock',
        duration: 0,
        showHundredths: false,
        audioEnabled: false,
        audioVolume: 50
      }
    ]
  })

  const [isDarkMode, setIsDarkMode] = useState(() => {
    const saved = localStorage.getItem('stage-timer-dark-mode')
    return saved ? JSON.parse(saved) : false
  })

  const [activeTimerId, setActiveTimerId] = useState('countdown')
  const [message, setMessage] = useState('')
  const [showMessage, setShowMessage] = useState(false)

  useEffect(() => {
    localStorage.setItem('stage-timer-configs', JSON.stringify(timers))
  }, [timers])

  useEffect(() => {
    localStorage.setItem('stage-timer-dark-mode', JSON.stringify(isDarkMode))
    if (isDarkMode) {
      document.documentElement.classList.add('dark')
    } else {
      document.documentElement.classList.remove('dark')
    }
  }, [isDarkMode])

  const updateTimer = useCallback((config: TimerConfig) => {
    setTimers(prev => prev.map(timer => timer.id === config.id ? config : timer))
  }, [])

  const toggleDarkMode = useCallback(() => {
    setIsDarkMode((prev: boolean) => !prev)
  }, [])

  return (
    <TimerContext.Provider value={{
      timers,
      updateTimer,
      activeTimerId,
      setActiveTimerId,
      isDarkMode,
      toggleDarkMode,
      message,
      setMessage,
      showMessage,
      setShowMessage
    }}>
      {children}
    </TimerContext.Provider>
  )
}

function App() {
  return (
    <TimerProvider>
      <TimerTabs />
    </TimerProvider>
  )
}

const TimerTabs: React.FC = () => {
  const { timers, activeTimerId, setActiveTimerId, isDarkMode } = useTimerContext()

  return (
    <div className={isDarkMode ? 'dark' : ''}>
      <Tabs value={activeTimerId} onValueChange={setActiveTimerId} className="w-full">
        <div className={`sticky top-0 z-10 ${isDarkMode ? 'bg-gray-900' : 'bg-white'} border-b`}>
          <TabsList className="grid w-full grid-cols-3 max-w-md mx-auto">
            {timers.map(timer => (
              <TabsTrigger key={timer.id} value={timer.id} className="flex items-center gap-2">
                {timer.type === 'countdown' && <TimerIcon className="h-4 w-4" />}
                {timer.type === 'countup' && <StopCircle className="h-4 w-4" />}
                {timer.type === 'clock' && <Clock className="h-4 w-4" />}
                {timer.name.split(' ')[0]}
              </TabsTrigger>
            ))}
          </TabsList>
        </div>
        
        {timers.map(timer => (
          <TabsContent key={timer.id} value={timer.id} className="mt-0">
            <Timer config={timer} />
          </TabsContent>
        ))}
      </Tabs>
    </div>
  )
}

export default App
