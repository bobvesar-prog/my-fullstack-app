import { useCallback, useState, useRef } from "react";
import { validateFileType, formatFileSize } from "@/lib/file-utils";
import { Button } from "@/components/ui/button";
import { X, Upload, File } from "lucide-react";
import { cn } from "@/lib/utils";

interface FileUploadProps {
  onFileSelect: (file: File) => void;
  accept: string[];
  maxSize?: number;
  label: string;
  description?: string;
  className?: string;
  disabled?: boolean;
}

export default function FileUpload({
  onFileSelect,
  accept,
  maxSize = 50 * 1024 * 1024, // 50MB default
  label,
  description,
  className,
  disabled = false
}: FileUploadProps) {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [dragOver, setDragOver] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileSelect = useCallback((file: File) => {
    setError(null);
    
    if (!validateFileType(file, accept)) {
      setError(`Invalid file type. Allowed types: ${accept.join(', ')}`);
      return;
    }
    
    if (file.size > maxSize) {
      setError(`File too large. Maximum size: ${formatFileSize(maxSize)}`);
      return;
    }
    
    setSelectedFile(file);
    onFileSelect(file);
  }, [accept, maxSize, onFileSelect]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      handleFileSelect(file);
    }
  };

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(false);
    
    const file = e.dataTransfer.files[0];
    if (file) {
      handleFileSelect(file);
    }
  }, [handleFileSelect]);

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(true);
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(false);
  }, []);

  const clearFile = () => {
    setSelectedFile(null);
    setError(null);
  };

  return (
    <div className={cn("space-y-3", className)}>
      <label className="block text-sm font-medium text-gray-300">{label}</label>
      
      {!selectedFile ? (
        <div
          className={cn(
            "border-2 border-dashed rounded-lg p-8 text-center cursor-pointer transition-colors",
            dragOver 
              ? "border-gaming-accent bg-gaming-accent/5" 
              : "border-gaming-light hover:border-gaming-accent",
            disabled && "opacity-50 cursor-not-allowed"
          )}
          onDrop={handleDrop}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onClick={() => !disabled && fileInputRef.current?.click()}
          data-testid="file-upload-dropzone"
        >
          <div className="space-y-3">
            <div className={cn(
              "w-16 h-16 rounded-full flex items-center justify-center mx-auto transition-colors",
              dragOver ? "bg-gaming-accent text-gaming-dark" : "bg-gaming-light text-gray-400"
            )}>
              <Upload className="w-6 h-6" />
            </div>
            <div>
              <p className="text-gray-300 font-medium">{description || `Click to upload ${accept?.join(', ') || 'files'}`}</p>
              <p className="text-gray-500 text-sm">or drag and drop</p>
            </div>
            <p className="text-xs text-gray-500">Maximum file size: {formatFileSize(maxSize)}</p>
          </div>
          
          <input
            ref={fileInputRef}
            type="file"
            className="hidden"
            accept={accept?.join(',') || ''}
            onChange={handleInputChange}
            disabled={disabled}
            data-testid="file-input"
          />
        </div>
      ) : (
        <div className="bg-gaming-light rounded-lg p-4" data-testid="selected-file-info">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <File className="w-5 h-5 text-gaming-accent" />
              <div>
                <span className="text-gray-300 text-sm font-medium">{selectedFile.name}</span>
                <p className="text-gray-500 text-xs">{formatFileSize(selectedFile.size)}</p>
              </div>
            </div>
            <Button
              variant="ghost"
              size="sm"
              onClick={clearFile}
              className="text-gray-400 hover:text-red-400"
              data-testid="clear-file-button"
            >
              <X className="w-4 h-4" />
            </Button>
          </div>
        </div>
      )}
      
      {error && (
        <div className="text-red-400 text-sm bg-red-900/20 border border-red-600 rounded p-2" data-testid="file-error">
          {error}
        </div>
      )}
    </div>
  );
}
