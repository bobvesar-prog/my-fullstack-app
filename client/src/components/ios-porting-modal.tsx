import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Loader2, Info, Smartphone } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { downloadFile } from "@/lib/file-utils";
import FileUpload from "./file-upload";

interface IosPortingModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function IosPortingModal({ isOpen, onClose }: IosPortingModalProps) {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const { toast } = useToast();

  const portToIosMutation = useMutation({
    mutationFn: async (file: File) => {
      const formData = new FormData();
      formData.append('file', file);
      
      const response = await fetch('/api/tools/ios-porting', {
        method: 'POST',
        body: formData,
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.message || 'Failed to port to iOS');
      }

      return response.blob();
    },
    onSuccess: (blob) => {
      downloadFile(blob, `ios_ported_${selectedFile?.name || 'pack.zip'}`);
      toast({
        title: "Success!",
        description: "iOS porting completed successfully. Your file is downloading.",
      });
      onClose();
      setSelectedFile(null);
    },
    onError: (error: Error) => {
      toast({
        title: "Error",
        description: error.message,
        variant: "destructive",
      });
    },
  });

  const handleFileSelect = (file: File) => {
    setSelectedFile(file);
  };

  const handlePort = () => {
    if (!selectedFile) return;
    portToIosMutation.mutate(selectedFile);
  };

  const handleClose = () => {
    if (!portToIosMutation.isPending) {
      onClose();
      setSelectedFile(null);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={handleClose}>
      <DialogContent className="max-w-md bg-gaming-gray border-gaming-light text-gray-100" data-testid="ios-porting-modal">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold flex items-center gap-2">
            <Smartphone className="w-6 h-6 text-gaming-accent" />
            iOS Porting
          </DialogTitle>
          <DialogDescription className="text-gray-400">
            Convert Minecraft packs for iOS compatibility with encryption processing
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6">
          <Alert className="bg-gaming-light border-gaming-accent">
            <Info className="h-4 w-4 text-gaming-accent" />
            <AlertDescription className="text-gray-300">
              Confused about how this works?{" "}
              <a href="#" className="text-gaming-accent hover:text-gaming-emerald underline">
                Watch our tutorial video
              </a>
            </AlertDescription>
          </Alert>

          <FileUpload
            onFileSelect={handleFileSelect}
            accept={['.zip']}
            label="Select Pack ZIP File"
            description="Click to upload ZIP file"
            disabled={portToIosMutation.isPending}
          />

          <div className="flex space-x-3">
            <Button
              variant="outline"
              onClick={handleClose}
              disabled={portToIosMutation.isPending}
              className="flex-1 bg-gaming-light hover:bg-gray-600 text-gray-300 border-gaming-light"
              data-testid="cancel-button"
            >
              Cancel
            </Button>
            <Button
              onClick={handlePort}
              disabled={!selectedFile || portToIosMutation.isPending}
              className="flex-1 bg-gaming-accent hover:bg-gaming-emerald text-gaming-dark font-semibold"
              data-testid="port-ios-button"
            >
              {portToIosMutation.isPending ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  Processing...
                </>
              ) : (
                'Port to iOS'
              )}
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
