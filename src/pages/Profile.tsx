import { useState, useEffect } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { User, Mail, Calendar, Image, Download, Clock } from "lucide-react";
import EditProfileDialog from "@/components/EditProfileDialog";
import { toast } from "sonner";

interface ProcessedImage {
  id: string;
  originalPreview: string;
  processedPreview: string;
  extractedText: string;
  timestamp: string;
  mode: "deblur" | "full";
}

const Profile = () => {
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [processedImages, setProcessedImages] = useState<ProcessedImage[]>([]);
  
  // Mock user data
  const [user, setUser] = useState({
    name: "Alex Designer",
    email: "alex@pixelmorph.com",
    joinDate: "January 2025",
    imagesProcessed: 127,
    imagesDownloaded: 98,
    hoursUsed: 12.5,
  });

  useEffect(() => {
    const savedImages = JSON.parse(localStorage.getItem('processedImages') || '[]');
    setProcessedImages(savedImages);
  }, []);

  const handleSaveProfile = (data: { name: string; email: string }) => {
    setUser((prev) => ({
      ...prev,
      name: data.name,
      email: data.email,
    }));
  };

  const handleDownloadImage = (imageUrl: string, imageId: string) => {
    fetch(imageUrl)
      .then(res => res.blob())
      .then(blob => {
        const url = window.URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.download = `platevision-${imageId}.png`;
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
        <div className="container mx-auto max-w-4xl">
          <div className="mb-8">
            <h1 className="text-4xl md:text-5xl font-bold gradient-text mb-4">
              Profile
            </h1>
            <p className="text-muted-foreground text-lg">
              Manage your account and view your activity
            </p>
          </div>

          <div className="grid gap-6">
            <Card className="glass-card border-white/10 p-8">
              <div className="flex flex-col md:flex-row items-center gap-6">
                <Avatar className="h-24 w-24 border-4 border-primary/20">
                  <AvatarImage src="https://api.dicebear.com/7.x/avataaars/svg?seed=Alex" />
                  <AvatarFallback>AD</AvatarFallback>
                </Avatar>
                
                <div className="flex-1 text-center md:text-left">
                  <h2 className="text-2xl font-bold mb-2">{user.name}</h2>
                  <div className="flex flex-col md:flex-row gap-3 text-muted-foreground text-sm">
                    <span className="flex items-center gap-2 justify-center md:justify-start">
                      <Mail className="h-4 w-4" />
                      {user.email}
                    </span>
                    <span className="flex items-center gap-2 justify-center md:justify-start">
                      <Calendar className="h-4 w-4" />
                      Joined {user.joinDate}
                    </span>
                  </div>
                  <div className="mt-3 flex gap-2 justify-center md:justify-start">
                    <Badge variant="secondary" className="glass">Pro User</Badge>
                    <Badge variant="outline" className="glass">Verified</Badge>
                  </div>
                </div>

                <Button variant="hero" onClick={() => setIsEditDialogOpen(true)}>
                  Edit Profile
                </Button>
              </div>
            </Card>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <Card className="glass-card border-white/10 p-6">
                <div className="flex items-center gap-3 mb-3">
                  <div className="p-3 rounded-xl bg-primary/20">
                    <Image className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold">{user.imagesProcessed}</p>
                    <p className="text-sm text-muted-foreground">Images Processed</p>
                  </div>
                </div>
              </Card>

              <Card className="glass-card border-white/10 p-6">
                <div className="flex items-center gap-3 mb-3">
                  <div className="p-3 rounded-xl bg-secondary/20">
                    <Download className="h-6 w-6 text-secondary" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold">{user.imagesDownloaded}</p>
                    <p className="text-sm text-muted-foreground">Downloads</p>
                  </div>
                </div>
              </Card>

              <Card className="glass-card border-white/10 p-6">
                <div className="flex items-center gap-3 mb-3">
                  <div className="p-3 rounded-xl bg-accent/20">
                    <Clock className="h-6 w-6 text-accent" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold">{user.hoursUsed}h</p>
                    <p className="text-sm text-muted-foreground">Time Saved</p>
                  </div>
                </div>
              </Card>
            </div>

            <Card className="glass-card border-white/10 p-8">
              <h3 className="text-xl font-semibold mb-4">Processing History</h3>
              {processedImages.length === 0 ? (
                <div className="text-center py-12 text-muted-foreground">
                  <Image className="h-12 w-12 mx-auto mb-3 opacity-50" />
                  <p>No processed images yet</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {processedImages.map((img) => (
                    <div key={img.id} className="glass rounded-xl p-4">
                      <div className="flex flex-col md:flex-row gap-4">
                        <div className="flex gap-3 flex-1">
                          <div className="w-24 h-24 rounded-lg overflow-hidden bg-muted/20 flex-shrink-0">
                            <img 
                              src={img.processedPreview} 
                              alt="Processed" 
                              className="w-full h-full object-cover"
                            />
                          </div>
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-2">
                              <Badge variant={img.mode === "full" ? "default" : "secondary"} className="text-xs">
                                {img.mode === "full" ? "Full Pipeline" : "Deblur Only"}
                              </Badge>
                              {img.extractedText && (
                                <Badge variant="outline" className="text-xs font-mono">
                                  {img.extractedText}
                                </Badge>
                              )}
                            </div>
                            <p className="text-sm text-muted-foreground">
                              {new Date(img.timestamp).toLocaleDateString()} at{' '}
                              {new Date(img.timestamp).toLocaleTimeString()}
                            </p>
                          </div>
                        </div>
                        <Button 
                          variant="glass" 
                          size="sm"
                          onClick={() => handleDownloadImage(img.processedPreview, img.id)}
                          className="w-full md:w-auto"
                        >
                          <Download className="h-4 w-4 mr-2" />
                          Download
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </Card>
          </div>
        </div>
      </main>

      <Footer />
      
      <EditProfileDialog
        open={isEditDialogOpen}
        onOpenChange={setIsEditDialogOpen}
        currentName={user.name}
        currentEmail={user.email}
        onSave={handleSaveProfile}
      />
    </div>
  );
};

export default Profile;
