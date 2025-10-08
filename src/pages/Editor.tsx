import { useState, useRef, useEffect, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ImageUpload from "@/components/ImageUpload";
import ImageControls from "@/components/ImageControls";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";
import { toast } from "sonner";
import axios from "axios";

const Editor = () => {
  const navigate = useNavigate();
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const debounceTimerRef = useRef<NodeJS.Timeout | null>(null);
  
  const [originalImage, setOriginalImage] = useState<File | null>(null);
  const [originalPreview, setOriginalPreview] = useState<string>("");
  const [processedPreview, setProcessedPreview] = useState<string>("");
  const [extractedText, setExtractedText] = useState<string>("");
  const [isProcessing, setIsProcessing] = useState(false);
  const [processingMode, setProcessingMode] = useState<"deblur" | "full">("full");
  
  const [brightness, setBrightness] = useState(100);
  const [contrast, setContrast] = useState(100);
  const [saturation, setSaturation] = useState(100);
  const [size, setSize] = useState(100);
  const [blur, setBlur] = useState(0);
  const [hueRotate, setHueRotate] = useState(0);
  const [sepia, setSepia] = useState(0);
  const [grayscale, setGrayscale] = useState(0);
  const [invert, setInvert] = useState(0);
  const [opacity, setOpacity] = useState(100);
  const [temperature, setTemperature] = useState(0);
  const [exposure, setExposure] = useState(0);
  const [vignette, setVignette] = useState(0);

  // Process image with API
  const processImageWithAPI = async (file: File, mode: "deblur" | "full") => {
    setIsProcessing(true);
    try {
      const formData = new FormData();
      formData.append('file', file);
      formData.append('mode', mode);
      
      const response = await axios.post('https://avalyn-thermochemical-terrence.ngrok-free.dev/process', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });
      
      setExtractedText(response.data.text || "");
      toast.success(mode === "deblur" ? "Image deblurred successfully!" : "License plate recognized successfully!");
      return response.data.image;
    } catch (error) {
      console.error('API processing error:', error);
      toast.error("Failed to process image");
      return URL.createObjectURL(file);
    } finally {
      setIsProcessing(false);
    }
  };

  const handleImageSelect = async (file: File) => {
    setOriginalImage(file);
    const preview = URL.createObjectURL(file);
    setOriginalPreview(preview);
    
    // Process with API
    const processed = await processImageWithAPI(file, processingMode);
    setProcessedPreview(processed);
    
    // Save to localStorage
    const imageData = {
      id: Date.now().toString(),
      originalPreview: preview,
      processedPreview: processed,
      extractedText,
      timestamp: new Date().toISOString(),
      mode: processingMode
    };
    
    const savedImages = JSON.parse(localStorage.getItem('processedImages') || '[]');
    savedImages.unshift(imageData);
    localStorage.setItem('processedImages', JSON.stringify(savedImages.slice(0, 20))); // Keep last 20
  };

  const applyFilters = useCallback(() => {
    if (!originalImage || !canvasRef.current) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    if (!ctx) return;

    const img = new Image();
    img.src = originalPreview;
    
    img.onload = () => {
      const scaleFactor = size / 100;
      canvas.width = img.width * scaleFactor;
      canvas.height = img.height * scaleFactor;
      
      // Apply CSS filters
      ctx.filter = `
        brightness(${brightness + exposure * 0.5}%) 
        contrast(${contrast}%) 
        saturate(${saturation}%) 
        blur(${blur}px) 
        hue-rotate(${hueRotate}deg) 
        sepia(${sepia}%) 
        grayscale(${grayscale}%) 
        invert(${invert}%) 
        opacity(${opacity}%)
      `.trim();
      
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
      
      // Apply temperature filter
      if (temperature !== 0) {
        const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
        const data = imageData.data;
        const tempFactor = temperature / 100;
        
        for (let i = 0; i < data.length; i += 4) {
          if (tempFactor > 0) {
            data[i] = Math.min(255, data[i] + tempFactor * 30);     // Add red for warmth
            data[i + 2] = Math.max(0, data[i + 2] - tempFactor * 20); // Reduce blue
          } else {
            data[i] = Math.max(0, data[i] + tempFactor * 30);        // Reduce red for cool
            data[i + 2] = Math.min(255, data[i + 2] - tempFactor * 20); // Add blue
          }
        }
        ctx.putImageData(imageData, 0, 0);
      }
      
      // Apply vignette effect
      if (vignette > 0) {
        const centerX = canvas.width / 2;
        const centerY = canvas.height / 2;
        const maxRadius = Math.sqrt(centerX * centerX + centerY * centerY);
        const gradient = ctx.createRadialGradient(centerX, centerY, 0, centerX, centerY, maxRadius);
        
        gradient.addColorStop(0, `rgba(0, 0, 0, 0)`);
        gradient.addColorStop(1, `rgba(0, 0, 0, ${vignette / 100})`);
        
        ctx.fillStyle = gradient;
        ctx.fillRect(0, 0, canvas.width, canvas.height);
      }
      
      const processedUrl = canvas.toDataURL('image/png');
      setProcessedPreview(processedUrl);
    };
  }, [originalImage, originalPreview, brightness, contrast, saturation, size, blur, hueRotate, sepia, grayscale, invert, opacity, temperature, exposure, vignette]);

  useEffect(() => {
    if (originalImage) {
      // Debounce filter application for smooth sliders
      if (debounceTimerRef.current) {
        clearTimeout(debounceTimerRef.current);
      }
      
      debounceTimerRef.current = setTimeout(() => {
        applyFilters();
      }, 50); // 50ms debounce for smooth performance
    }
    
    return () => {
      if (debounceTimerRef.current) {
        clearTimeout(debounceTimerRef.current);
      }
    };
  }, [applyFilters, originalImage]);

  const handleReset = () => {
    setBrightness(100);
    setContrast(100);
    setSaturation(100);
    setSize(100);
    setBlur(0);
    setHueRotate(0);
    setSepia(0);
    setGrayscale(0);
    setInvert(0);
    setOpacity(100);
    setTemperature(0);
    setExposure(0);
    setVignette(0);
    setExtractedText("");
  };

  const handleDownload = () => {
    if (!processedPreview) return;

    // Convert data URL to blob for proper download
    fetch(processedPreview)
      .then(res => res.blob())
      .then(blob => {
        const url = window.URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.download = `platevision-${Date.now()}.png`;
        link.href = url;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        window.URL.revokeObjectURL(url);
        
        toast.success("Image downloaded successfully!");
      })
      .catch(() => {
        toast.error("Failed to download image");
      });
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      <main className="flex-1 pt-24 pb-12 px-4">
        <div className="container mx-auto">
          <Button 
            variant="glass" 
            onClick={() => navigate('/')}
            className="mb-6"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Home
          </Button>

          <div className="mb-8 text-center">
            <h1 className="text-4xl md:text-5xl font-bold gradient-text mb-4">
              License Plate Recognition
            </h1>
            <p className="text-muted-foreground text-lg mb-6">
              AI-powered image deblurring and license plate detection with OCR
            </p>
            
            <div className="flex items-center justify-center gap-4 mb-6">
              <div className="glass-card p-4 rounded-xl inline-flex items-center gap-6">
                <label className="flex items-center gap-3 cursor-pointer group">
                  <input
                    type="radio"
                    name="mode"
                    value="deblur"
                    checked={processingMode === "deblur"}
                    onChange={(e) => setProcessingMode(e.target.value as "deblur" | "full")}
                    className="w-4 h-4 text-primary border-primary/30 focus:ring-primary focus:ring-2"
                  />
                  <span className="text-sm font-medium group-hover:text-primary transition-colors">
                    Deblur Only
                  </span>
                </label>
                
                <div className="w-px h-6 bg-border" />
                
                <label className="flex items-center gap-3 cursor-pointer group">
                  <input
                    type="radio"
                    name="mode"
                    value="full"
                    checked={processingMode === "full"}
                    onChange={(e) => setProcessingMode(e.target.value as "deblur" | "full")}
                    className="w-4 h-4 text-primary border-primary/30 focus:ring-primary focus:ring-2"
                  />
                  <span className="text-sm font-medium group-hover:text-primary transition-colors">
                    Full Pipeline (Deblur + YOLO + OCR)
                  </span>
                </label>
              </div>
            </div>
          </div>

          {!originalImage ? (
            <div className="max-w-2xl mx-auto">
              <ImageUpload 
                onImageSelect={handleImageSelect} 
                previewUrl={originalPreview}
              />
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2 space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="glass-card rounded-2xl p-4">
                    <h3 className="text-sm font-semibold mb-3 text-muted-foreground">Original</h3>
                    <div className="aspect-video rounded-xl overflow-hidden bg-muted/20">
                      <img 
                        src={originalPreview} 
                        alt="Original" 
                        className="w-full h-full object-contain"
                      />
                    </div>
                  </div>
                  
                  <div className="glass-card rounded-2xl p-4">
                    <h3 className="text-sm font-semibold mb-3 text-muted-foreground">Processed</h3>
                    <div className="aspect-video rounded-xl overflow-hidden bg-muted/20 relative">
                      {isProcessing && (
                        <div className="absolute inset-0 bg-background/80 backdrop-blur-sm flex items-center justify-center z-10">
                          <div className="text-center">
                            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-3"></div>
                            <p className="text-sm font-medium">Processing...</p>
                          </div>
                        </div>
                      )}
                      <img 
                        src={processedPreview} 
                        alt="Processed" 
                        className="w-full h-full object-contain"
                      />
                    </div>
                  </div>
                </div>
                
                {extractedText && processingMode === "full" && (
                  <div className="glass-card rounded-2xl p-6 border-2 border-primary/30">
                    <div className="flex items-center gap-2 mb-4">
                      <div className="h-2 w-2 rounded-full bg-primary animate-pulse" />
                      <h3 className="text-lg font-bold text-primary">Recognized License Plate</h3>
                    </div>
                    <div className="bg-background/50 rounded-xl p-6 border border-primary/20">
                      <p className="text-3xl font-bold text-center tracking-wider text-primary" style={{ textShadow: '0 0 20px rgba(34, 197, 94, 0.5)' }}>
                        {extractedText}
                      </p>
                    </div>
                  </div>
                )}
                
                <Button 
                  variant="secondary" 
                  className="w-full"
                  onClick={() => {
                    setOriginalImage(null);
                    setOriginalPreview("");
                    setProcessedPreview("");
                    setExtractedText("");
                    handleReset();
                  }}
                >
                  Upload New Image
                </Button>
              </div>

              <div>
                <ImageControls
                  brightness={brightness}
                  contrast={contrast}
                  saturation={saturation}
                  size={size}
                  blur={blur}
                  hueRotate={hueRotate}
                  sepia={sepia}
                  grayscale={grayscale}
                  invert={invert}
                  opacity={opacity}
                  temperature={temperature}
                  exposure={exposure}
                  vignette={vignette}
                  onBrightnessChange={(v) => setBrightness(v[0])}
                  onContrastChange={(v) => setContrast(v[0])}
                  onSaturationChange={(v) => setSaturation(v[0])}
                  onSizeChange={(v) => setSize(v[0])}
                  onBlurChange={(v) => setBlur(v[0])}
                  onHueRotateChange={(v) => setHueRotate(v[0])}
                  onSepiaChange={(v) => setSepia(v[0])}
                  onGrayscaleChange={(v) => setGrayscale(v[0])}
                  onInvertChange={(v) => setInvert(v[0])}
                  onOpacityChange={(v) => setOpacity(v[0])}
                  onTemperatureChange={(v) => setTemperature(v[0])}
                  onExposureChange={(v) => setExposure(v[0])}
                  onVignetteChange={(v) => setVignette(v[0])}
                  onReset={handleReset}
                  onDownload={handleDownload}
                />
              </div>
            </div>
          )}
          
          <canvas ref={canvasRef} className="hidden" />
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Editor;
