import { useState, useRef } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Upload, X, MapPin } from "lucide-react";
import confetti from "canvas-confetti";

interface WasteReportFormProps {
  onSubmit?: (data: { image: string; type: string; location: string }) => void;
}

export default function WasteReportForm({ onSubmit }: WasteReportFormProps) {
  const [image, setImage] = useState<string | null>(null);
  const [wasteType, setWasteType] = useState("");
  const [location, setLocation] = useState("");
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImage(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = () => {
    if (!image || !wasteType || !location) {
      alert("Please fill all fields");
      return;
    }
    
    confetti({
      particleCount: 100,
      spread: 70,
      origin: { y: 0.6 }
    });
    
    onSubmit?.({ image, type: wasteType, location });
    
    setImage(null);
    setWasteType("");
    setLocation("");
  };

  return (
    <Card className="p-6">
      <h2 className="text-2xl font-bold mb-6">Report Waste</h2>
      
      <div className="space-y-6">
        <div>
          <Label>Upload Image</Label>
          <div
            className="mt-2 border-2 border-dashed border-border rounded-md p-8 text-center cursor-pointer hover-elevate"
            onClick={() => fileInputRef.current?.click()}
            data-testid="upload-zone"
          >
            {image ? (
              <div className="relative">
                <img src={image} alt="Waste" className="max-h-48 mx-auto rounded-md" />
                <Button
                  size="icon"
                  variant="destructive"
                  className="absolute top-2 right-2"
                  onClick={(e) => {
                    e.stopPropagation();
                    setImage(null);
                  }}
                  data-testid="button-remove-image"
                >
                  <X className="w-4 h-4" />
                </Button>
              </div>
            ) : (
              <div className="flex flex-col items-center gap-2 text-muted-foreground">
                <Upload className="w-12 h-12" />
                <p>Click or drag to upload image</p>
              </div>
            )}
          </div>
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            className="hidden"
            onChange={handleImageUpload}
            data-testid="input-file"
          />
        </div>

        <div>
          <Label>Waste Type</Label>
          <Select value={wasteType} onValueChange={setWasteType}>
            <SelectTrigger className="mt-2" data-testid="select-waste-type">
              <SelectValue placeholder="Select type" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="plastic">Plastic</SelectItem>
              <SelectItem value="fishing-nets">Fishing Nets</SelectItem>
              <SelectItem value="glass">Glass</SelectItem>
              <SelectItem value="metal">Metal</SelectItem>
              <SelectItem value="other">Other</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div>
          <Label>Location</Label>
          <div className="mt-2 flex gap-2">
            <input
              type="text"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              placeholder="Enter location"
              className="flex-1 px-3 py-2 border border-input rounded-md bg-background"
              data-testid="input-location"
            />
            <Button variant="outline" size="icon" data-testid="button-pin-location">
              <MapPin className="w-4 h-4" />
            </Button>
          </div>
        </div>

        <Button
          onClick={handleSubmit}
          className="w-full"
          disabled={!image || !wasteType || !location}
          data-testid="button-submit-report"
        >
          Submit Report (+10 Green Credits)
        </Button>
      </div>
    </Card>
  );
}
