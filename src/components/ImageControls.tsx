import { Slider } from "@/components/ui/slider";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Download, RotateCw } from "lucide-react";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";

interface ImageControlsProps {
  brightness: number;
  contrast: number;
  saturation: number;
  size: number;
  blur: number;
  hueRotate: number;
  sepia: number;
  grayscale: number;
  invert: number;
  opacity: number;
  temperature: number;
  exposure: number;
  vignette: number;
  onBrightnessChange: (value: number[]) => void;
  onContrastChange: (value: number[]) => void;
  onSaturationChange: (value: number[]) => void;
  onSizeChange: (value: number[]) => void;
  onBlurChange: (value: number[]) => void;
  onHueRotateChange: (value: number[]) => void;
  onSepiaChange: (value: number[]) => void;
  onGrayscaleChange: (value: number[]) => void;
  onInvertChange: (value: number[]) => void;
  onOpacityChange: (value: number[]) => void;
  onTemperatureChange: (value: number[]) => void;
  onExposureChange: (value: number[]) => void;
  onVignetteChange: (value: number[]) => void;
  onReset: () => void;
  onDownload: () => void;
}

const ImageControls = ({
  brightness,
  contrast,
  saturation,
  size,
  blur,
  hueRotate,
  sepia,
  grayscale,
  invert,
  opacity,
  temperature,
  exposure,
  vignette,
  onBrightnessChange,
  onContrastChange,
  onSaturationChange,
  onSizeChange,
  onBlurChange,
  onHueRotateChange,
  onSepiaChange,
  onGrayscaleChange,
  onInvertChange,
  onOpacityChange,
  onTemperatureChange,
  onExposureChange,
  onVignetteChange,
  onReset,
  onDownload,
}: ImageControlsProps) => {
  const FilterControl = ({ 
    label, 
    value, 
    onChange, 
    min = 0, 
    max = 200, 
    step = 1,
    unit = "%"
  }: { 
    label: string; 
    value: number; 
    onChange: (value: number[]) => void;
    min?: number;
    max?: number;
    step?: number;
    unit?: string;
  }) => (
    <div className="space-y-2">
      <div className="flex justify-between items-center">
        <Label className="text-sm font-medium">{label}</Label>
        <span className="text-xs text-muted-foreground font-mono">
          {value}{unit}
        </span>
      </div>
      <Slider
        value={[value]}
        onValueChange={onChange}
        min={min}
        max={max}
        step={step}
        className="w-full"
      />
    </div>
  );

  return (
    <div className="glass-card rounded-2xl p-6 h-fit sticky top-24">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold">Filters & Adjustments</h3>
        <Button variant="ghost" size="sm" onClick={onReset}>
          <RotateCw className="h-4 w-4 mr-2" />
          Reset
        </Button>
      </div>

      <ScrollArea className="h-[calc(100vh-300px)] pr-4">
        <div className="space-y-5">
          <div>
            <h4 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3">
              Basic Adjustments
            </h4>
            <div className="space-y-4">
              <FilterControl 
                label="Brightness" 
                value={brightness} 
                onChange={onBrightnessChange} 
                max={200}
              />
              <FilterControl 
                label="Contrast" 
                value={contrast} 
                onChange={onContrastChange} 
                max={200}
              />
              <FilterControl 
                label="Saturation" 
                value={saturation} 
                onChange={onSaturationChange} 
                max={200}
              />
              <FilterControl 
                label="Exposure" 
                value={exposure} 
                onChange={onExposureChange} 
                min={-100}
                max={100}
              />
            </div>
          </div>

          <Separator className="bg-white/10" />

          <div>
            <h4 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3">
              Color Effects
            </h4>
            <div className="space-y-4">
              <FilterControl 
                label="Temperature" 
                value={temperature} 
                onChange={onTemperatureChange} 
                min={-100}
                max={100}
              />
              <FilterControl 
                label="Hue Rotation" 
                value={hueRotate} 
                onChange={onHueRotateChange} 
                min={0}
                max={360}
                unit="°"
              />
              <FilterControl 
                label="Sepia" 
                value={sepia} 
                onChange={onSepiaChange} 
                max={100}
              />
              <FilterControl 
                label="Grayscale" 
                value={grayscale} 
                onChange={onGrayscaleChange} 
                max={100}
              />
              <FilterControl 
                label="Invert" 
                value={invert} 
                onChange={onInvertChange} 
                max={100}
              />
            </div>
          </div>

          <Separator className="bg-white/10" />

          <div>
            <h4 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3">
              Effects
            </h4>
            <div className="space-y-4">
              <FilterControl 
                label="Blur" 
                value={blur} 
                onChange={onBlurChange} 
                min={0}
                max={20}
                step={0.5}
                unit="px"
              />
              <FilterControl 
                label="Vignette" 
                value={vignette} 
                onChange={onVignetteChange} 
                max={100}
              />
              <FilterControl 
                label="Opacity" 
                value={opacity} 
                onChange={onOpacityChange} 
                max={100}
              />
            </div>
          </div>

          <Separator className="bg-white/10" />

          <div>
            <h4 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3">
              Transform
            </h4>
            <div className="space-y-4">
              <FilterControl 
                label="Size" 
                value={size} 
                onChange={onSizeChange} 
                min={25}
                max={200}
                step={5}
              />
            </div>
          </div>
        </div>
      </ScrollArea>

      <div className="mt-6 pt-4 border-t border-white/10">
        <Button variant="hero" className="w-full" size="lg" onClick={onDownload}>
          <Download className="h-4 w-4 mr-2" />
          Download Image
        </Button>
      </div>
    </div>
  );
};

export default ImageControls;
