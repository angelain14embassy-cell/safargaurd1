
'use client';

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { triggerSOS } from "@/app/actions";
import { useGeolocation, useUserId } from "@/lib/hooks";
import { Siren } from "lucide-react";
import { useState } from "react";

export function SosButton() {
  const { toast } = useToast();
  const userId = useUserId();
  const { latitude, longitude, error: geoError } = useGeolocation();
  const [isSending, setIsSending] = useState(false);

  const handleSos = async () => {
    if (!userId) {
       toast({
        variant: "destructive",
        title: "User ID not available",
        description: "Please wait a moment and try again.",
      });
      return;
    }

    if (geoError) {
      toast({
        variant: "destructive",
        title: "Location Error",
        description: "Could not get your location. Please enable location services.",
      });
      return;
    }

    if (latitude === null || longitude === null) {
      toast({
        variant: "destructive",
        title: "Location Pending",
        description: "Still trying to get your location. Please wait and try again.",
      });
      return;
    }

    setIsSending(true);
    const result = await triggerSOS({ userId, latitude, longitude });
    setIsSending(false);

    if (result.success) {
      toast({
        title: "SOS Signal Sent",
        description: "Help is on the way. Your location has been broadcasted.",
      });
    } else {
      toast({
        variant: "destructive",
        title: "SOS Failed",
        description: result.message,
      });
    }
  };

  return (
    <AlertDialog>
      <AlertDialogTrigger asChild>
        <Button
          variant="destructive"
          className="h-32 w-32 rounded-full text-lg font-bold shadow-lg animate-pulse hover:animate-none flex-col gap-2"
          disabled={!userId}
        >
            <Siren className="h-10 w-10"/>
          SOS
        </Button>
      </AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Confirm Emergency SOS</AlertDialogTitle>
          <AlertDialogDescription>
            This will immediately send your current location to our emergency response team. Only use this in a genuine emergency.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel disabled={isSending}>Cancel</AlertDialogCancel>
          <AlertDialogAction
            onClick={handleSos}
            disabled={isSending || !userId}
            className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
          >
            {isSending ? "Sending..." : "Confirm SOS"}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
