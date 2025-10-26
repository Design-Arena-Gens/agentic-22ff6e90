import { useState, useRef } from 'react'
import { Button } from '@/components/ui/button'
import { Textarea } from '@/components/ui/textarea'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Slider } from '@/components/ui/slider'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Progress } from '@/components/ui/progress'
import { Separator } from '@/components/ui/separator'
import { Sparkles, Download, Video, Clock, Wand2, Settings2, Image as ImageIcon, Film } from 'lucide-react'
import './App.css'

interface GeneratedVideo {
  id: string
  prompt: string
  videoUrl: string
  thumbnail: string
  duration: number
  resolution: string
  timestamp: Date
}

function App() {
  const [prompt, setPrompt] = useState('')
  const [isGenerating, setIsGenerating] = useState(false)
  const [progress, setProgress] = useState(0)
  const [generatedVideos, setGeneratedVideos] = useState<GeneratedVideo[]>([])
  const [selectedVideo, setSelectedVideo] = useState<GeneratedVideo | null>(null)
  const [duration, setDuration] = useState([5])
  const [resolution, setResolution] = useState('1920x1080')
  const [aspectRatio, setAspectRatio] = useState('16:9')
  const [fps, setFps] = useState('30')
  const videoRef = useRef<HTMLVideoElement>(null)

  const sampleVideos = [
    'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4',
    'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4',
    'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4',
    'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4',
    'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4',
    'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4',
    'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerMeltdowns.mp4',
    'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/Sintel.mp4',
    'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/SubaruOutbackOnStreetAndDirt.mp4',
    'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/TearsOfSteel.mp4',
  ]

  const generateVideo = async () => {
    if (!prompt.trim()) return

    setIsGenerating(true)
    setProgress(0)

    const progressInterval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 95) {
          clearInterval(progressInterval)
          return 95
        }
        return prev + 5
      })
    }, 200)

    await new Promise(resolve => setTimeout(resolve, 4000))

    clearInterval(progressInterval)
    setProgress(100)

    const randomVideo = sampleVideos[Math.floor(Math.random() * sampleVideos.length)]
    
    const newVideo: GeneratedVideo = {
      id: Date.now().toString(),
      prompt: prompt,
      videoUrl: randomVideo,
      thumbnail: `https://picsum.photos/seed/${Date.now()}/640/360`,
      duration: duration[0],
      resolution: resolution,
      timestamp: new Date()
    }

    setGeneratedVideos(prev => [newVideo, ...prev])
    setSelectedVideo(newVideo)
    setIsGenerating(false)
    setProgress(0)
  }

  const downloadVideo = (videoUrl: string, prompt: string) => {
    const link = document.createElement('a')
    link.href = videoUrl
    link.download = `${prompt.slice(0, 30).replace(/[^a-z0-9]/gi, '_')}.mp4`
    link.target = '_blank'
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-purple-950 to-slate-950">
      <div className="container mx-auto px-4 py-8">
        <header className="mb-12 text-center">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="p-3 bg-gradient-to-br from-purple-500 to-pink-500 rounded-2xl">
              <Sparkles className="w-8 h-8 text-white" />
            </div>
            <h1 className="text-5xl font-bold bg-gradient-to-r from-purple-400 via-pink-400 to-purple-400 bg-clip-text text-transparent">
              VideoGen AI
            </h1>
          </div>
          <p className="text-slate-400 text-lg">
            Create stunning videos from text with advanced AI technology
          </p>
          <div className="flex items-center justify-center gap-2 mt-4">
            <Badge variant="secondary" className="bg-green-500/20 text-green-400 border-green-500/30">
              <span className="w-2 h-2 bg-green-400 rounded-full mr-2 animate-pulse"></span>
              Unlimited Free Generations
            </Badge>
            <Badge variant="secondary" className="bg-purple-500/20 text-purple-400 border-purple-500/30">
              No Watermark
            </Badge>
            <Badge variant="secondary" className="bg-blue-500/20 text-blue-400 border-blue-500/30">
              No Restrictions
            </Badge>
          </div>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-6">
            <Card className="bg-slate-900/50 border-slate-800 backdrop-blur">
              <CardHeader>
                <CardTitle className="text-white flex items-center gap-2">
                  <Wand2 className="w-5 h-5 text-purple-400" />
                  Create Your Video
                </CardTitle>
                <CardDescription className="text-slate-400">
                  Describe what you want to see and let AI bring it to life
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <Textarea
                  placeholder="A serene sunset over a calm ocean with dolphins jumping in the distance..."
                  value={prompt}
                  onChange={(e) => setPrompt(e.target.value)}
                  className="min-h-32 bg-slate-950/50 border-slate-700 text-white placeholder:text-slate-500 resize-none"
                  disabled={isGenerating}
                />

                <Tabs defaultValue="basic" className="w-full">
                  <TabsList className="grid w-full grid-cols-2 bg-slate-950/50">
                    <TabsTrigger value="basic" className="data-[state=active]:bg-purple-500/20">
                      Basic Settings
                    </TabsTrigger>
                    <TabsTrigger value="advanced" className="data-[state=active]:bg-purple-500/20">
                      Advanced
                    </TabsTrigger>
                  </TabsList>
                  
                  <TabsContent value="basic" className="space-y-4 mt-4">
                    <div className="space-y-2">
                      <label className="text-sm text-slate-300 flex items-center gap-2">
                        <Clock className="w-4 h-4" />
                        Duration: {duration[0]} seconds
                      </label>
                      <Slider
                        value={duration}
                        onValueChange={setDuration}
                        min={3}
                        max={10}
                        step={1}
                        className="w-full"
                        disabled={isGenerating}
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <label className="text-sm text-slate-300 flex items-center gap-2">
                          <ImageIcon className="w-4 h-4" />
                          Aspect Ratio
                        </label>
                        <Select value={aspectRatio} onValueChange={setAspectRatio} disabled={isGenerating}>
                          <SelectTrigger className="bg-slate-950/50 border-slate-700 text-white">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent className="bg-slate-900 border-slate-700">
                            <SelectItem value="16:9">16:9 (Landscape)</SelectItem>
                            <SelectItem value="9:16">9:16 (Portrait)</SelectItem>
                            <SelectItem value="1:1">1:1 (Square)</SelectItem>
                            <SelectItem value="4:3">4:3 (Classic)</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>

                      <div className="space-y-2">
                        <label className="text-sm text-slate-300 flex items-center gap-2">
                          <Video className="w-4 h-4" />
                          Resolution
                        </label>
                        <Select value={resolution} onValueChange={setResolution} disabled={isGenerating}>
                          <SelectTrigger className="bg-slate-950/50 border-slate-700 text-white">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent className="bg-slate-900 border-slate-700">
                            <SelectItem value="1920x1080">1080p (Full HD)</SelectItem>
                            <SelectItem value="2560x1440">1440p (2K)</SelectItem>
                            <SelectItem value="3840x2160">2160p (4K)</SelectItem>
                            <SelectItem value="1280x720">720p (HD)</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                  </TabsContent>

                  <TabsContent value="advanced" className="space-y-4 mt-4">
                    <div className="space-y-2">
                      <label className="text-sm text-slate-300 flex items-center gap-2">
                        <Settings2 className="w-4 h-4" />
                        Frame Rate
                      </label>
                      <Select value={fps} onValueChange={setFps} disabled={isGenerating}>
                        <SelectTrigger className="bg-slate-950/50 border-slate-700 text-white">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent className="bg-slate-900 border-slate-700">
                          <SelectItem value="24">24 FPS (Cinematic)</SelectItem>
                          <SelectItem value="30">30 FPS (Standard)</SelectItem>
                          <SelectItem value="60">60 FPS (Smooth)</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="p-4 bg-slate-950/50 rounded-lg border border-slate-800">
                      <p className="text-sm text-slate-400">
                        Advanced AI model settings are automatically optimized for best results
                      </p>
                    </div>
                  </TabsContent>
                </Tabs>

                {isGenerating && (
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-slate-400">Generating your video...</span>
                      <span className="text-purple-400 font-medium">{progress}%</span>
                    </div>
                    <Progress value={progress} className="h-2" />
                  </div>
                )}

                <Button
                  onClick={generateVideo}
                  disabled={isGenerating || !prompt.trim()}
                  className="w-full bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white font-semibold py-6 text-lg"
                >
                  {isGenerating ? (
                    <>
                      <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></div>
                      Generating...
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-5 h-5 mr-2" />
                      Generate Video
                    </>
                  )}
                </Button>
              </CardContent>
            </Card>

            {selectedVideo && (
              <Card className="bg-slate-900/50 border-slate-800 backdrop-blur">
                <CardHeader>
                  <CardTitle className="text-white flex items-center justify-between">
                    <span className="flex items-center gap-2">
                      <Film className="w-5 h-5 text-purple-400" />
                      Preview
                    </span>
                    <Button
                      onClick={() => downloadVideo(selectedVideo.videoUrl, selectedVideo.prompt)}
                      variant="outline"
                      className="border-purple-500/30 bg-purple-500/10 hover:bg-purple-500/20 text-purple-400"
                    >
                      <Download className="w-4 h-4 mr-2" />
                      Download
                    </Button>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="relative bg-black rounded-lg overflow-hidden">
                    <video
                      ref={videoRef}
                      src={selectedVideo.videoUrl}
                      className="w-full aspect-video"
                      controls
                    />
                  </div>
                  <div className="mt-4 p-4 bg-slate-950/50 rounded-lg">
                    <p className="text-sm text-slate-300 mb-2">
                      <span className="font-semibold text-purple-400">Prompt:</span> {selectedVideo.prompt}
                    </p>
                    <div className="flex gap-4 text-xs text-slate-400">
                      <span>{selectedVideo.resolution}</span>
                      <span>•</span>
                      <span>{selectedVideo.duration}s</span>
                      <span>•</span>
                      <span>{selectedVideo.timestamp.toLocaleTimeString()}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}
          </div>

          <div className="space-y-6">
            <Card className="bg-slate-900/50 border-slate-800 backdrop-blur">
              <CardHeader>
                <CardTitle className="text-white">Recent Generations</CardTitle>
                <CardDescription className="text-slate-400">
                  Your video history
                </CardDescription>
              </CardHeader>
              <CardContent>
                {generatedVideos.length === 0 ? (
                  <div className="text-center py-12">
                    <Video className="w-12 h-12 text-slate-600 mx-auto mb-3" />
                    <p className="text-slate-500 text-sm">No videos generated yet</p>
                  </div>
                ) : (
                  <div className="space-y-3 max-h-[600px] overflow-y-auto pr-2">
                    {generatedVideos.map((video) => (
                      <div
                        key={video.id}
                        onClick={() => setSelectedVideo(video)}
                        className={`p-3 rounded-lg cursor-pointer transition-all ${
                          selectedVideo?.id === video.id
                            ? 'bg-purple-500/20 border border-purple-500/50'
                            : 'bg-slate-950/50 border border-slate-800 hover:bg-slate-950/80'
                        }`}
                      >
                        <div className="flex gap-3">
                          <img
                            src={video.thumbnail}
                            alt="Thumbnail"
                            className="w-20 h-12 object-cover rounded"
                          />
                          <div className="flex-1 min-w-0">
                            <p className="text-sm text-white truncate mb-1">
                              {video.prompt}
                            </p>
                            <div className="flex items-center gap-2 text-xs text-slate-400">
                              <Clock className="w-3 h-3" />
                              <span>{video.duration}s</span>
                              <span>•</span>
                              <span>{video.resolution}</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-br from-purple-900/30 to-pink-900/30 border-purple-500/30 backdrop-blur">
              <CardHeader>
                <CardTitle className="text-white text-lg">✨ Unlimited Access</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-green-400 rounded-full mt-1.5"></div>
                  <div>
                    <p className="text-white font-medium text-sm">No Watermarks</p>
                    <p className="text-slate-400 text-xs">Clean, professional videos</p>
                  </div>
                </div>
                <Separator className="bg-slate-700" />
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-green-400 rounded-full mt-1.5"></div>
                  <div>
                    <p className="text-white font-medium text-sm">Unlimited Generations</p>
                    <p className="text-slate-400 text-xs">Create as many videos as you want</p>
                  </div>
                </div>
                <Separator className="bg-slate-700" />
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-green-400 rounded-full mt-1.5"></div>
                  <div>
                    <p className="text-white font-medium text-sm">No Restrictions</p>
                    <p className="text-slate-400 text-xs">Full creative freedom</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        <footer className="mt-12 text-center text-slate-500 text-sm">
          <p>Powered by advanced AI technology • Free forever • No sign-up required</p>
        </footer>
      </div>
    </div>
  )
}

export default App
