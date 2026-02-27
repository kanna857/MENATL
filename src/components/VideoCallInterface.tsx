import React, { useState, useRef, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { 
  Video, 
  VideoOff, 
  Mic, 
  MicOff, 
  Phone, 
  PhoneOff, 
  MessageCircle,
  Settings,
  Users,
  Share,
  Camera,
  Monitor
} from 'lucide-react';

interface VideoCallInterfaceProps {
  appointment?: any;
  userRole: 'patient' | 'doctor';
  onEndCall: () => void;
}

const VideoCallInterface: React.FC<VideoCallInterfaceProps> = ({
  appointment,
  userRole,
  onEndCall
}) => {
  const [isVideoOn, setIsVideoOn] = useState(true);
  const [isAudioOn, setIsAudioOn] = useState(true);
  const [isCallActive, setIsCallActive] = useState(false);
  const [isScreenSharing, setIsScreenSharing] = useState(false);
  const [chatMessages, setChatMessages] = useState<any[]>([]);
  const [newMessage, setNewMessage] = useState('');
  const [connectionStatus, setConnectionStatus] = useState<'connecting' | 'connected' | 'disconnected'>('disconnected');
  
  const localVideoRef = useRef<HTMLVideoElement>(null);
  const remoteVideoRef = useRef<HTMLVideoElement>(null);
  const localStream = useRef<MediaStream | null>(null);

  useEffect(() => {
    // Initialize WebRTC when component mounts
    initializeMedia();
    
    return () => {
      // Cleanup streams when component unmounts
      if (localStream.current) {
        localStream.current.getTracks().forEach(track => track.stop());
      }
    };
  }, []);

  const initializeMedia = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: true,
        audio: true
      });
      
      localStream.current = stream;
      if (localVideoRef.current) {
        localVideoRef.current.srcObject = stream;
      }
    } catch (error) {
      console.error('Error accessing media devices:', error);
    }
  };

  const startCall = () => {
    setIsCallActive(true);
    setConnectionStatus('connecting');
    
    // Simulate connection process
    setTimeout(() => {
      setConnectionStatus('connected');
    }, 2000);
  };

  const endCall = () => {
    setIsCallActive(false);
    setConnectionStatus('disconnected');
    onEndCall();
  };

  const toggleVideo = () => {
    setIsVideoOn(!isVideoOn);
    if (localStream.current) {
      const videoTrack = localStream.current.getVideoTracks()[0];
      if (videoTrack) {
        videoTrack.enabled = !isVideoOn;
      }
    }
  };

  const toggleAudio = () => {
    setIsAudioOn(!isAudioOn);
    if (localStream.current) {
      const audioTrack = localStream.current.getAudioTracks()[0];
      if (audioTrack) {
        audioTrack.enabled = !isAudioOn;
      }
    }
  };

  const startScreenShare = async () => {
    try {
      const screenStream = await navigator.mediaDevices.getDisplayMedia({
        video: true,
        audio: true
      });
      
      setIsScreenSharing(true);
      
      screenStream.getVideoTracks()[0].onended = () => {
        setIsScreenSharing(false);
        // Switch back to camera
        initializeMedia();
      };
      
      if (localVideoRef.current) {
        localVideoRef.current.srcObject = screenStream;
      }
    } catch (error) {
      console.error('Error starting screen share:', error);
    }
  };

  const sendMessage = () => {
    if (newMessage.trim()) {
      const message = {
        id: Date.now(),
        sender: userRole,
        text: newMessage,
        timestamp: new Date().toLocaleTimeString()
      };
      setChatMessages(prev => [...prev, message]);
      setNewMessage('');
    }
  };

  return (
    <div className="space-y-6">
      {/* Video Area */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-96 lg:h-[600px]">
        {/* Main Video */}
        <div className="lg:col-span-2">
          <Card className="neural-card h-full">
            <CardContent className="p-0 h-full relative">
              <div className="relative w-full h-full bg-slate-900 rounded-lg overflow-hidden">
                {/* Remote Video (Doctor/Patient) */}
                <video
                  ref={remoteVideoRef}
                  className="w-full h-full object-cover"
                  autoPlay
                  playsInline
                />
                
                {/* Connection Status Overlay */}
                {connectionStatus !== 'connected' && (
                  <div className="absolute inset-0 bg-slate-900/80 flex items-center justify-center">
                    <div className="text-center">
                      {connectionStatus === 'connecting' ? (
                        <>
                          <div className="w-16 h-16 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
                          <p className="text-white text-lg">Connecting to {userRole === 'patient' ? 'doctor' : 'patient'}...</p>
                        </>
                      ) : (
                        <>
                          <Video className="w-16 h-16 text-slate-500 mx-auto mb-4" />
                          <p className="text-slate-400">Call not started</p>
                        </>
                      )}
                    </div>
                  </div>
                )}
                
                {/* Local Video (Picture in Picture) */}
                <div className="absolute bottom-4 right-4 w-32 h-24 bg-slate-800 rounded-lg overflow-hidden border-2 border-slate-600">
                  <video
                    ref={localVideoRef}
                    className="w-full h-full object-cover"
                    autoPlay
                    playsInline
                    muted
                  />
                  {!isVideoOn && (
                    <div className="absolute inset-0 bg-slate-900 flex items-center justify-center">
                      <VideoOff className="w-6 h-6 text-slate-400" />
                    </div>
                  )}
                </div>

                {/* Call Status Badge */}
                <div className="absolute top-4 left-4">
                  <Badge variant={connectionStatus === 'connected' ? 'default' : 'secondary'}>
                    {connectionStatus === 'connected' ? 'Live Call' : 'Not Connected'}
                  </Badge>
                </div>

                {/* Participant Info */}
                {appointment && (
                  <div className="absolute top-4 right-4 bg-slate-900/80 backdrop-blur-sm rounded-lg p-3">
                    <div className="flex items-center gap-2 text-white">
                      <Users className="w-4 h-4" />
                      <span className="text-sm">
                        {userRole === 'patient' ? appointment.doctor : appointment.patient}
                      </span>
                    </div>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Chat Panel */}
        <Card className="neural-card">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-white">
              <MessageCircle className="h-5 w-5 text-blue-400" />
              Chat
            </CardTitle>
          </CardHeader>
          <CardContent className="p-4 space-y-4 h-full flex flex-col">
            {/* Messages */}
            <div className="flex-1 space-y-3 overflow-y-auto">
              {chatMessages.map((message) => (
                <div
                  key={message.id}
                  className={`flex ${message.sender === userRole ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-xs p-3 rounded-lg ${
                      message.sender === userRole
                        ? 'bg-blue-600 text-white'
                        : 'bg-slate-700 text-white'
                    }`}
                  >
                    <p className="text-sm">{message.text}</p>
                    <p className="text-xs opacity-70 mt-1">{message.timestamp}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Message Input */}
            <div className="flex gap-2">
              <Input
                value={newMessage}
                onChange={(e) => setNewMessage(e.target.value)}
                placeholder="Type a message..."
                onKeyPress={(e) => e.key === 'Enter' && sendMessage()}
                className="flex-1"
              />
              <Button onClick={sendMessage} size="sm" className="cyber-button">
                Send
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Call Controls */}
      <Card className="neural-card">
        <CardContent className="p-6">
          <div className="flex items-center justify-between">
            {/* Left Controls */}
            <div className="flex gap-3">
              <Button
                onClick={toggleVideo}
                variant={isVideoOn ? 'default' : 'destructive'}
                size="lg"
                className="cyber-button"
              >
                {isVideoOn ? <Video className="h-5 w-5" /> : <VideoOff className="h-5 w-5" />}
              </Button>
              
              <Button
                onClick={toggleAudio}
                variant={isAudioOn ? 'default' : 'destructive'}
                size="lg"
                className="cyber-button"
              >
                {isAudioOn ? <Mic className="h-5 w-5" /> : <MicOff className="h-5 w-5" />}
              </Button>

              <Button
                onClick={startScreenShare}
                variant="outline"
                size="lg"
                className="cyber-button"
                disabled={isScreenSharing}
              >
                {isScreenSharing ? <Monitor className="h-5 w-5" /> : <Share className="h-5 w-5" />}
                {isScreenSharing ? 'Sharing' : 'Share Screen'}
              </Button>
            </div>

            {/* Center - Call Status */}
            <div className="flex items-center gap-4">
              {isCallActive ? (
                <div className="flex items-center gap-2 text-green-400">
                  <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse"></div>
                  <span>Call Active</span>
                </div>
              ) : (
                <span className="text-slate-400">Ready to call</span>
              )}
            </div>

            {/* Right Controls */}
            <div className="flex gap-3">
              {!isCallActive ? (
                <Button
                  onClick={startCall}
                  size="lg"
                  className="cyber-button-enhanced"
                >
                  <Phone className="h-5 w-5 mr-2" />
                  Start Call
                </Button>
              ) : (
                <Button
                  onClick={endCall}
                  variant="destructive"
                  size="lg"
                  className="cyber-button-accent"
                >
                  <PhoneOff className="h-5 w-5 mr-2" />
                  End Call
                </Button>
              )}

              <Button variant="outline" size="lg" className="cyber-button">
                <Settings className="h-5 w-5" />
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default VideoCallInterface;