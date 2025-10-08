import { useCallback, useState } from "react"
import { Upload, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { toast } from "sonner"

interface ImageUploadProps {
  onImageSelect: (file: File) => void
  previewUrl?: string
}

const ImageUpload = ({ onImageSelect, previewUrl }: ImageUploadProps) => {
  const [isDragging, setIsDragging] = useState(false)

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(true)
  }, [])

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(false)
  }, [])

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault()
      setIsDragging(false)

      const file = e.dataTransfer.files[0]
      if (file && file.type.startsWith("image/")) {
        onImageSelect(file)
        toast.success("Image uploaded successfully!")
      } else {
        toast.error("Please upload a valid image file")
      }
    },
    [onImageSelect]
  )

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      onImageSelect(file)
      toast.success("Image uploaded successfully!")
    }
  }

  const handleButtonClick = () => {
    document.getElementById("file-upload-input")?.click()
  }

  return (
    <div className="w-full">
      {!previewUrl ? (
        <div
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
          className={`glass-card rounded-2xl border-2 border-dashed transition-all duration-300 ${
            isDragging
              ? "border-primary bg-primary/10 scale-105"
              : "border-white/20 hover:border-primary/50"
          }`}
        >
          <div className="flex flex-col items-center justify-center p-12 md:p-16">
            <div className="relative mb-4">
              <Upload className="h-16 w-16 text-primary animate-float" />
              <div className="absolute inset-0 blur-xl bg-primary/30 animate-glow-pulse" />
            </div>
            <h3 className="text-xl font-semibold mb-2">Drop your image here</h3>
            <p className="text-muted-foreground text-sm mb-4">
              or click to browse
            </p>
            <Button variant="hero" size="lg" onClick={handleButtonClick}>
              Choose File
            </Button>
            <input
              id="file-upload-input"
              type="file"
              accept="image/*"
              onChange={handleFileInput}
              className="hidden"
            />
          </div>
        </div>
      ) : (
        <div className="glass-card rounded-2xl p-4 animate-fade-in-scale">
          <div className="relative aspect-video rounded-xl overflow-hidden">
            <img
              src={previewUrl}
              alt="Uploaded preview"
              className="w-full h-full object-contain"
            />
          </div>
        </div>
      )}
    </div>
  )
}

export default ImageUpload
