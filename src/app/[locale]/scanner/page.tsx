'use client';

import { useState, useEffect, useRef } from 'react';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { QrCode, CheckCircle, XCircle } from 'lucide-react';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog"
import { Skeleton } from '@/components/ui/skeleton';
import { useToast } from '@/hooks/use-toast';
import jsQR from 'jsqr';

export default function ScannerPage() {
  const [result, setResult] = useState<string | null>(null);
  const [showDialog, setShowDialog] = useState(false);
  const [hasCameraPermission, setHasCameraPermission] = useState<boolean | null>(null);
  const { toast } = useToast();
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animationFrameId = useRef<number>();

  const resetScanner = () => {
    setResult(null);
    setShowDialog(false);
  }

  useEffect(() => {
    const tick = () => {
      if (videoRef.current && videoRef.current.readyState === videoRef.current.HAVE_ENOUGH_DATA) {
        if (canvasRef.current) {
          const canvas = canvasRef.current;
          const video = videoRef.current;
          const context = canvas.getContext('2d');
  
          if(context) {
            canvas.height = video.videoHeight;
            canvas.width = video.videoWidth;
            context.drawImage(video, 0, 0, canvas.width, canvas.height);
            const imageData = context.getImageData(0, 0, canvas.width, canvas.height);
            const code = jsQR(imageData.data, imageData.width, imageData.height, {
              inversionAttempts: 'dontInvert',
            });
  
            if (code && code.data) {
              setResult(code.data);
              setShowDialog(true);
              if (animationFrameId.current) {
                cancelAnimationFrame(animationFrameId.current);
              }
              return; // Stop scanning
            }
          }
        }
      }
      animationFrameId.current = requestAnimationFrame(tick);
    };

    const getCameraPermission = async () => {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' } });
        setHasCameraPermission(true);

        if (videoRef.current) {
          videoRef.current.srcObject = stream;
        }
        animationFrameId.current = requestAnimationFrame(tick);
      } catch (error) {
        console.error('Error accessing camera:', error);
        setHasCameraPermission(false);
        toast({
          variant: 'destructive',
          title: 'Camera Access Denied',
          description: 'Please enable camera permissions in your browser settings to use this app.',
        });
      }
    };

    getCameraPermission();

    return () => {
      if (animationFrameId.current) {
        cancelAnimationFrame(animationFrameId.current);
      }
      if (videoRef.current && videoRef.current.srcObject) {
        const stream = videoRef.current.srcObject as MediaStream;
        stream.getTracks().forEach(track => track.stop());
      }
    };
  }, [toast]);

  useEffect(() => {
    if (!showDialog && hasCameraPermission) {
        animationFrameId.current = requestAnimationFrame(() => {
            if (videoRef.current && videoRef.current.readyState === videoRef.current.HAVE_ENOUGH_DATA) {
                if (canvasRef.current) {
                    const canvas = canvasRef.current;
                    const video = videoRef.current;
                    const context = canvas.getContext('2d');

                    if (context) {
                        canvas.height = video.videoHeight;
                        canvas.width = video.videoWidth;
                        context.drawImage(video, 0, 0, canvas.width, canvas.height);
                        const imageData = context.getImageData(0, 0, canvas.width, canvas.height);
                        const code = jsQR(imageData.data, imageData.width, imageData.height, {
                            inversionAttempts: 'dontInvert',
                        });

                        if (code && code.data) {
                            setResult(code.data);
                            setShowDialog(true);
                            return;
                        }
                    }
                }
            }
            if (!result) {
                animationFrameId.current = requestAnimationFrame(tick);
            }
        });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [showDialog, hasCameraPermission, result]);


  return (
    <div className="h-full w-full bg-black text-white flex flex-col items-center justify-center relative overflow-hidden p-4">
      <div className="absolute inset-0 bg-black/60 z-10"></div>
      
      <div className="relative z-20 w-full max-w-md flex flex-col items-center justify-center text-center">
        <h2 className="text-3xl font-bold tracking-tight font-headline flex items-center gap-2 mb-2">
            <QrCode />
            QR Code Scanner
        </h2>
        <p className="text-white/70 text-sm mb-6">Position a QR code inside the frame to scan it.</p>
        
        <div className="w-full aspect-square max-w-sm rounded-2xl overflow-hidden relative border-4 border-dashed border-white/50 bg-gray-900">
           {hasCameraPermission === null && <Skeleton className="w-full h-full" />}
           
           {hasCameraPermission === false && (
                <div className="w-full h-full bg-black flex items-center justify-center p-4">
                    <Alert variant="destructive">
                        <XCircle className="h-4 w-4" />
                        <AlertTitle>Camera Access Required</AlertTitle>
                        <AlertDescription>
                        Please allow camera access in your browser settings to use the scanner.
                        </AlertDescription>
                    </Alert>
                </div>
            )}
          
          <video ref={videoRef} className="w-full h-full object-cover" autoPlay playsInline muted hidden={result !== null || hasCameraPermission !== true}></video>
          <canvas ref={canvasRef} style={{ display: 'none' }} />


          {!result && hasCameraPermission && (
             <div className="absolute inset-0 flex items-center justify-center">
                  <div className="absolute top-0 w-full h-1 bg-sky-400 shadow-[0_0_15px_3px_#87CEEB] animate-scan-line"></div>
              </div>
          )}

          {result && (
            <div className="w-full h-full bg-black flex items-center justify-center">
                <CheckCircle className="w-24 h-24 text-green-500" />
            </div>
          )}
        </div>

      </div>
      
       <AlertDialog open={showDialog} onOpenChange={setShowDialog}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>QR Code Scanned Successfully</AlertDialogTitle>
            <AlertDialogDescription className="break-all">
              The following data was scanned:
              <pre className="mt-2 p-2 bg-muted rounded-md text-muted-foreground">{result}</pre>
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogAction onClick={resetScanner}>Scan Again</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      <style jsx>{`
        @keyframes scan-line {
            0% { transform: translateY(-10%); opacity: 0.5; }
            50% { transform: translateY(calc(100% + 5%)); opacity: 1; }
            100% { transform: translateY(-10%); opacity: 0.5; }
        }
        .animate-scan-line {
            animation: scan-line 4s cubic-bezier(0.4, 0, 0.6, 1) infinite;
        }
      `}</style>
    </div>
  );
}
