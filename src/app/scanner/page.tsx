
'use client';

import { Button } from "@/components/ui/button";
import { ScanLine } from "lucide-react";

export default function ScannerPage() {
    return (
        <div className="h-full w-full bg-black text-white flex flex-col items-center justify-center relative overflow-hidden">
            <div className="absolute inset-0 bg-black/50 z-10"></div>
            
            <div className="relative z-20 w-full max-w-md aspect-square flex flex-col items-center justify-center p-4">
                <div className="w-full h-full border-4 border-dashed border-white/50 rounded-2xl relative overflow-hidden">
                     {/* Animated scan line */}
                    <div className="absolute top-0 w-full h-1 bg-sky-400 shadow-[0_0_10px_2px_#87CEEB] animate-scan-line"></div>
                </div>

                <p className="mt-8 text-lg font-semibold font-headline">Position QR Code within the frame</p>
                <p className="text-white/70 text-sm">Scanning will start automatically</p>

                <Button variant="secondary" className="mt-8">
                    Simulate Scan
                </Button>
            </div>

            <style jsx>{`
                @keyframes scan-line {
                    0% { transform: translateY(0%); }
                    100% { transform: translateY(calc(100% - 2px)); }
                }
                .animate-scan-line {
                    animation: scan-line 3s ease-in-out infinite;
                }
            `}</style>
        </div>
    );
}
