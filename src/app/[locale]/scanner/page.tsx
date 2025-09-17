
'use client';

import { useState } from 'react';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { QrCode, ScanLine, CheckCircle, XCircle } from 'lucide-react';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog"
import dynamic from 'next/dynamic';
import { Skeleton } from '@/components/ui/skeleton';

const QrScanner = dynamic(() => import('react-qr-scanner'), {
  ssr: false,
  loading: () => <Skeleton className="w-full h-full" />,
});


export default function ScannerPage() {
  const [result, setResult] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [showDialog, setShowDialog] = useState(false);

  const handleScan = (data: { text: string } | null) => {
    if (result) return; // Already have a result, do nothing.

    if (data && data.text) {
      setResult(data.text);
      setError(null);
      setShowDialog(true);
    }
  };

  const handleError = (err: any) => {
    console.error(err);
    if (error) return; // Don't set error if one is already shown
    if (err?.name === 'NotAllowedError') {
        setError('Camera access was denied. Please enable it in your browser settings.');
    } else {
        setError('Could not access the camera. Please ensure it is not being used by another application.');
    }
  }

  const resetScanner = () => {
    setResult(null);
    setError(null);
    setShowDialog(false);
  }

  return (
    <div className="h-full w-full bg-black text-white flex flex-col items-center justify-center relative overflow-hidden p-4">
      <div className="absolute inset-0 bg-black/60 z-10"></div>
      
      <div className="relative z-20 w-full max-w-md flex flex-col items-center justify-center text-center">
        <h2 className="text-3xl font-bold tracking-tight font-headline flex items-center gap-2 mb-2">
            <QrCode />
            QR Code Scanner
        </h2>
        <p className="text-white/70 text-sm mb-6">Position a QR code inside the frame to scan it.</p>
        
        <div className="w-full aspect-square max-w-sm rounded-2xl overflow-hidden relative border-4 border-dashed border-white/50">
          {!result ? (
            <>
              <QrScanner
                delay={300}
                onError={handleError}
                onScan={handleScan}
                style={{ width: '100%', height: '100%' }}
                constraints={{ video: { facingMode: 'environment' } }}
              />
              <div className="absolute inset-0 flex items-center justify-center">
                  <div className="absolute top-0 w-full h-1 bg-sky-400 shadow-[0_0_15px_3px_#87CEEB] animate-scan-line"></div>
              </div>
            </>
          ) : (
            <div className="w-full h-full bg-black flex items-center justify-center">
                <CheckCircle className="w-24 h-24 text-green-500" />
            </div>
          )}
        </div>
        
        {error && !result && (
            <Alert variant="destructive" className="mt-6">
                <XCircle className="h-4 w-4" />
                <AlertTitle>Scanning Error</AlertTitle>
                <AlertDescription>{error}</AlertDescription>
            </Alert>
        )}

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

