import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Loader2, Info, Users, Copy, Check } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { downloadFile, copyToClipboard } from "@/lib/file-utils";
import FileUpload from "./file-upload";

interface MultiplePersonasModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function MultiplePersonasModal({ isOpen, onClose }: MultiplePersonasModalProps) {
  const [packFile, setPackFile] = useState<File | null>(null);
  const [cacheFile, setCacheFile] = useState<File | null>(null);
  const [copiedPath, setCopiedPath] = useState(false);
  const { toast } = useToast();

  const createPersonasMutation = useMutation({
    mutationFn: async ({ packFile, cacheFile }: { packFile: File; cacheFile: File }) => {
      const formData = new FormData();
      formData.append('packFile', packFile);
      formData.append('cacheFile', cacheFile);
      
      const response = await fetch('/api/tools/multiple-personas', {
        method: 'POST',
        body: formData,
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.message || 'Failed to create multiple personas');
      }

      return response.blob();
    },
    onSuccess: (blob) => {
      downloadFile(blob, 'multiple_personas_pack.zip');
      toast({
        title: "Success!",
        description: "Multiple personas pack created successfully! Your file is downloading.",
      });
      onClose();
      setPackFile(null);
      setCacheFile(null);
    },
    onError: (error: Error) => {
      toast({
        title: "Error",
        description: error.message,
        variant: "destructive",
      });
    },
  });

  const handleCopyPath = async () => {
    const path = '%LocalAppData%\\Packages\\Microsoft.MinecraftUWP_8wekyb3d8bbwe\\LocalState\\premium_cache\\skin_packs';
    const success = await copyToClipboard(path);
    
    if (success) {
      setCopiedPath(true);
      toast({
        title: "Copied!",
        description: "Path copied to clipboard",
      });
      
      setTimeout(() => setCopiedPath(false), 2000);
    } else {
      toast({
        title: "Error",
        description: "Failed to copy path to clipboard",
        variant: "destructive",
      });
    }
  };

  const handleCreate = () => {
    if (!packFile || !cacheFile) return;
    createPersonasMutation.mutate({ packFile, cacheFile });
  };

  const handleClose = () => {
    if (!createPersonasMutation.isPending) {
      onClose();
      setPackFile(null);
      setCacheFile(null);
    }
  };

  const canCreate = packFile && cacheFile && !createPersonasMutation.isPending;

  return (
    <Dialog open={isOpen} onOpenChange={handleClose}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto bg-gaming-gray border-gaming-light text-gray-100" data-testid="multiple-personas-modal">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold flex items-center gap-2">
            <Users className="w-6 h-6 text-blue-400" />
            Multiple Personas
          </DialogTitle>
          <DialogDescription className="text-gray-400">
            Upload pack and cache files to create multiple persona packs
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6">
          <Alert className="bg-gaming-light border-blue-400">
            <Info className="h-4 w-4 text-blue-400" />
            <AlertDescription className="text-gray-300">
              Upload your pack file and a cache file. The manifest.json from the cache will override the pack's manifest.
            </AlertDescription>
          </Alert>

          <Alert className="bg-yellow-900/30 border-yellow-600">
            <Info className="h-4 w-4 text-yellow-400" />
            <AlertDescription className="text-yellow-200 space-y-3">
              <p className="font-semibold">Instructions</p>
              <p>
                For the cache file, please use a pack from the Minecraft Marketplace that you own.
                Navigate to the following path:
              </p>
              
              <div className="bg-gaming-dark rounded-lg p-3 font-mono text-xs border border-gaming-light">
                <div className="flex items-center justify-between">
                  <span className="break-all" data-testid="file-path">
                    %LocalAppData%\Packages\Microsoft.MinecraftUWP_8wekyb3d8bbwe\LocalState\premium_cache\skin_packs
                  </span>
                  <Button
                    size="sm"
                    onClick={handleCopyPath}
                    className={`ml-3 text-xs px-3 py-1 ${
                      copiedPath 
                        ? 'bg-green-500 hover:bg-green-600' 
                        : 'bg-blue-500 hover:bg-blue-600'
                    } text-white`}
                    data-testid="copy-path-button"
                  >
                    {copiedPath ? (
                      <>
                        <Check className="w-3 h-3 mr-1" />
                        Copied
                      </>
                    ) : (
                      <>
                        <Copy className="w-3 h-3 mr-1" />
                        Copy
                      </>
                    )}
                  </Button>
                </div>
              </div>
              
              <p>
                Find a pack folder there and either zip it for use as your cache file, or extract just the manifest.json file. The manifest.json from this cache will be used to override your pack's manifest.
              </p>
            </AlertDescription>
          </Alert>

          <div className="space-y-4">
            <div className="space-y-2">
              <FileUpload
                accept={[".zip"]}
                label="Pack File"
                description="Select your pack ZIP file"
                onFileSelect={setPackFile}
                maxSize={50 * 1024 * 1024} // 50MB
                data-testid="pack-file-upload"
              />
              {packFile && (
                <p className="text-xs text-gray-400" data-testid="selected-pack-file">
                  Selected: {packFile.name} ({(packFile.size / 1024 / 1024).toFixed(2)} MB)
                </p>
              )}
            </div>

            <div className="space-y-2">
              <FileUpload
                accept={[".zip", ".json"]}
                label="Cache File"
                description="Select your cache ZIP file (with manifest.json) or a manifest.json file"
                onFileSelect={setCacheFile}
                maxSize={50 * 1024 * 1024} // 50MB
                data-testid="cache-file-upload"
              />
              {cacheFile && (
                <p className="text-xs text-gray-400" data-testid="selected-cache-file">
                  Selected: {cacheFile.name} ({cacheFile.size > 1024 * 1024 ? (cacheFile.size / 1024 / 1024).toFixed(2) + ' MB' : (cacheFile.size / 1024).toFixed(1) + ' KB'})
                </p>
              )}
            </div>
          </div>

          <div className="flex justify-end gap-3">
            <Button
              variant="outline"
              onClick={handleClose}
              disabled={createPersonasMutation.isPending}
              className="border-gaming-light text-gray-300 hover:bg-gaming-light"
              data-testid="button-cancel"
            >
              Cancel
            </Button>
            <Button
              onClick={handleCreate}
              disabled={!canCreate}
              className={`${
                canCreate
                  ? 'bg-blue-600 hover:bg-blue-700 text-white'
                  : 'bg-gray-600 text-gray-400 cursor-not-allowed'
              }`}
              data-testid="button-create-personas"
            >
              {createPersonasMutation.isPending && (
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              )}
              Create Multiple Personas
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}