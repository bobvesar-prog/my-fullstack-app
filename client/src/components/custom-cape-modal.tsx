import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Loader2, Info, Shirt } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { downloadFile } from "@/lib/file-utils";
import FileUpload from "./file-upload";

interface CustomCapeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const capeTemplates = [
  "15th Anniversary",
  "Cherry",
  "Founders",
  "Mojang Studios",
  "Pancape",
  "Pride",
  "TikTok",
  "Twitch",
  "One Vanilla",
  "MCC"
];

export default function CustomCapeModal({ isOpen, onClose }: CustomCapeModalProps) {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [selectedTemplate, setSelectedTemplate] = useState("15th Anniversary");
  const { toast } = useToast();

  const createCapeMutation = useMutation({
    mutationFn: async ({ file, template }: { file: File; template: string }) => {
      const formData = new FormData();
      formData.append('file', file);
      formData.append('template', template);
      
      const response = await fetch('/api/tools/custom-cape', {
        method: 'POST',
        body: formData,
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.message || 'Failed to create custom cape');
      }

      return response.blob();
    },
    onSuccess: (blob) => {
      const fileName = `custom_cape_${selectedTemplate.toLowerCase().replace(/\s+/g, '_')}.zip`;
      downloadFile(blob, fileName);
      toast({
        title: "Success!",
        description: `Cape created with ${selectedTemplate} template! Your file is downloading.`,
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

  const handleCreate = () => {
    if (!selectedFile) return;
    createCapeMutation.mutate({ file: selectedFile, template: selectedTemplate });
  };

  const handleClose = () => {
    if (!createCapeMutation.isPending) {
      onClose();
      setSelectedFile(null);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={handleClose}>
      <DialogContent className="max-w-md bg-gaming-gray border-gaming-light text-gray-100" data-testid="custom-cape-modal">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold flex items-center gap-2">
            <Shirt className="w-6 h-6 text-purple-400" />
            Create Cape
          </DialogTitle>
          <DialogDescription className="text-gray-400">
            Create custom capes using templates and your PNG design
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6">
          <Alert className="bg-gaming-light border-purple-400">
            <Info className="h-4 w-4 text-purple-400" />
            <AlertDescription className="text-gray-300">
              New to cape creation?{" "}
              <a href="#" className="text-purple-400 hover:text-purple-300 underline">
                Watch our tutorial video
              </a>
            </AlertDescription>
          </Alert>

          <div className="space-y-3">
            <label className="block text-sm font-medium text-gray-300">Cape Template</label>
            <Select value={selectedTemplate} onValueChange={setSelectedTemplate} data-testid="cape-template-select">
              <SelectTrigger className="bg-gaming-light border-gaming-light text-gray-100">
                <SelectValue placeholder="Select template" />
              </SelectTrigger>
              <SelectContent className="bg-gaming-light border-gaming-light">
                {capeTemplates.map((template) => (
                  <SelectItem key={template} value={template} className="text-gray-100 hover:bg-gaming-gray">
                    {template}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <FileUpload
            onFileSelect={handleFileSelect}
            accept={['image/png']}
            label="Upload Cape Design (PNG)"
            description="Recommended: 64x32 pixels"
            disabled={createCapeMutation.isPending}
          />

          <div className="flex space-x-3">
            <Button
              variant="outline"
              onClick={handleClose}
              disabled={createCapeMutation.isPending}
              className="flex-1 bg-gaming-light hover:bg-gray-600 text-gray-300 border-gaming-light"
              data-testid="cancel-button"
            >
              Cancel
            </Button>
            <Button
              onClick={handleCreate}
              disabled={!selectedFile || createCapeMutation.isPending}
              className="flex-1 bg-purple-500 hover:bg-purple-600 text-white font-semibold"
              data-testid="create-cape-button"
            >
              {createCapeMutation.isPending ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  Creating...
                </>
              ) : (
                'Create Cape'
              )}
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
