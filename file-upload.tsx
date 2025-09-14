import { useCallback, useState } from "react";
import { useDropzone } from "react-dropzone";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import { Upload, X, FileImage } from "lucide-react";

interface FileUploadProps {
  files: File[];
  onFilesChange: (files: File[]) => void;
  maxFiles?: number;
  maxFileSize?: number;
  acceptedFileTypes?: string[];
  className?: string;
  "data-testid"?: string;
}

export function FileUpload({
  files,
  onFilesChange,
  maxFiles = 10,
  maxFileSize = 5 * 1024 * 1024, // 5MB
  acceptedFileTypes = ["image/*"],
  className = "",
  "data-testid": testId,
}: FileUploadProps) {
  const { toast } = useToast();
  const [dragActive, setDragActive] = useState(false);

  const onDrop = useCallback(
    (acceptedFiles: File[], rejectedFiles: any[]) => {
      // Handle rejected files
      if (rejectedFiles.length > 0) {
        rejectedFiles.forEach((rejection) => {
          const { file, errors } = rejection;
          errors.forEach((error: any) => {
            if (error.code === "file-too-large") {
              toast({
                title: "File too large",
                description: `${file.name} is larger than ${maxFileSize / (1024 * 1024)}MB`,
                variant: "destructive",
              });
            } else if (error.code === "file-invalid-type") {
              toast({
                title: "Invalid file type",
                description: `${file.name} is not a supported image format`,
                variant: "destructive",
              });
            } else {
              toast({
                title: "Upload error",
                description: error.message,
                variant: "destructive",
              });
            }
          });
        });
      }

      // Handle accepted files
      if (acceptedFiles.length > 0) {
        const newFiles = [...files, ...acceptedFiles];
        
        if (newFiles.length > maxFiles) {
          toast({
            title: "Too many files",
            description: `You can only upload up to ${maxFiles} files`,
            variant: "destructive",
          });
          onFilesChange([...files, ...acceptedFiles.slice(0, maxFiles - files.length)]);
        } else {
          onFilesChange(newFiles);
        }
      }
    },
    [files, maxFiles, maxFileSize, onFilesChange, toast]
  );

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: acceptedFileTypes.reduce((acc, type) => {
      acc[type] = [];
      return acc;
    }, {} as Record<string, string[]>),
    maxSize: maxFileSize,
    maxFiles: maxFiles - files.length,
    onDragEnter: () => setDragActive(true),
    onDragLeave: () => setDragActive(false),
  });

  const removeFile = (index: number) => {
    const newFiles = files.filter((_, i) => i !== index);
    onFilesChange(newFiles);
  };

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return "0 Bytes";
    const k = 1024;
    const sizes = ["Bytes", "KB", "MB", "GB"];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + " " + sizes[i];
  };

  return (
    <div className={`space-y-4 ${className}`} data-testid={testId}>
      {/* Upload Area */}
      <Card 
        className={`border-2 border-dashed transition-colors cursor-pointer ${
          isDragActive || dragActive
            ? "border-primary bg-primary/5" 
            : "border-muted-foreground/25 hover:border-primary/50"
        }`}
      >
        <CardContent 
          {...getRootProps()}
          className="p-8 text-center"
        >
          <input {...getInputProps()} />
          <div className="space-y-4">
            <div className="mx-auto w-16 h-16 bg-muted rounded-full flex items-center justify-center">
              <Upload className="h-8 w-8 text-muted-foreground" />
            </div>
            
            <div>
              <p className="text-lg font-medium">
                {isDragActive || dragActive
                  ? "Drop files here..."
                  : "Drag & drop images here, or click to browse"
                }
              </p>
              <p className="text-sm text-muted-foreground mt-2">
                Upload up to {maxFiles} images, max {maxFileSize / (1024 * 1024)}MB each
              </p>
              <p className="text-xs text-muted-foreground">
                Supported formats: JPG, PNG, WebP
              </p>
            </div>
            
            <Button type="button" variant="outline" size="sm">
              Choose Files
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* File List */}
      {files.length > 0 && (
        <div className="space-y-2">
          <h4 className="font-medium text-sm">Uploaded Files ({files.length})</h4>
          <div className="grid gap-2">
            {files.map((file, index) => (
              <div 
                key={`${file.name}-${index}`}
                className="flex items-center justify-between p-3 bg-muted rounded-lg"
                data-testid={`file-item-${index}`}
              >
                <div className="flex items-center space-x-3 flex-1 min-w-0">
                  <FileImage className="h-5 w-5 text-primary flex-shrink-0" />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium truncate" title={file.name}>
                      {file.name}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {formatFileSize(file.size)}
                    </p>
                  </div>
                </div>
                
                <div className="flex items-center space-x-2">
                  <Badge variant="secondary" className="text-xs">
                    Image
                  </Badge>
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    onClick={() => removeFile(index)}
                    className="h-8 w-8 p-0 hover:bg-destructive hover:text-destructive-foreground"
                    data-testid={`button-remove-file-${index}`}
                  >
                    <X className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
