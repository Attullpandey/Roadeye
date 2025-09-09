import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Camera, PlusCircle, Send } from "lucide-react";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { insertReportSchema } from "@shared/schema";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { z } from "zod";

const formSchema = insertReportSchema.extend({
  reporterName: z.string().optional(),
});

type FormData = z.infer<typeof formSchema>;

export default function ReportForm() {
  const [dragOver, setDragOver] = useState(false);
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      location: "",
      city: "",
      state: "",
      severity: "medium",
      description: "",
      reporterName: "",
    },
  });

  const createReportMutation = useMutation({
    mutationFn: (data: FormData) => apiRequest("POST", "/api/reports", data),
    onSuccess: () => {
      toast({
        title: "Report Submitted",
        description: "Your pothole report has been submitted successfully!",
      });
      reset();
      queryClient.invalidateQueries({ queryKey: ["/api/reports"] });
      queryClient.invalidateQueries({ queryKey: ["/api/potholes"] });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to submit report. Please try again.",
        variant: "destructive",
      });
    },
  });

  const onSubmit = (data: FormData) => {
    createReportMutation.mutate(data);
  };

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      // In a real implementation, upload the file and get URL
      toast({
        title: "Image Selected",
        description: `${file.name} ready for upload`,
      });
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(false);
    const files = e.dataTransfer.files;
    if (files.length > 0) {
      toast({
        title: "Image Dropped",
        description: `${files[0].name} ready for upload`,
      });
    }
  };

  return (
    <Card data-testid="card-report-form">
      <CardContent className="p-6">
        <h3 className="text-xl font-semibold text-foreground mb-4 flex items-center">
          <PlusCircle className="text-primary mr-2" />
          Report Pothole
        </h3>
        
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div>
            <Label htmlFor="location" className="block text-sm font-medium text-foreground mb-1">
              Location
            </Label>
            <Input
              id="location"
              placeholder="Enter address or use GPS"
              {...register("location")}
              data-testid="input-location"
            />
            {errors.location && (
              <p className="text-sm text-destructive mt-1">{errors.location.message}</p>
            )}
          </div>
          
          <div className="grid grid-cols-2 gap-3">
            <div>
              <Label htmlFor="city" className="block text-sm font-medium text-foreground mb-1">
                City
              </Label>
              <Input
                id="city"
                placeholder="City name"
                {...register("city")}
                data-testid="input-city"
              />
              {errors.city && (
                <p className="text-sm text-destructive mt-1">{errors.city.message}</p>
              )}
            </div>
            
            <div>
              <Label htmlFor="state" className="block text-sm font-medium text-foreground mb-1">
                State
              </Label>
              <Select onValueChange={(value) => setValue("state", value)}>
                <SelectTrigger data-testid="select-state">
                  <SelectValue placeholder="Select state" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Maharashtra">Maharashtra</SelectItem>
                  <SelectItem value="Karnataka">Karnataka</SelectItem>
                  <SelectItem value="Delhi">Delhi</SelectItem>
                  <SelectItem value="Tamil Nadu">Tamil Nadu</SelectItem>
                  <SelectItem value="Gujarat">Gujarat</SelectItem>
                  <SelectItem value="Rajasthan">Rajasthan</SelectItem>
                  <SelectItem value="West Bengal">West Bengal</SelectItem>
                  <SelectItem value="Uttar Pradesh">Uttar Pradesh</SelectItem>
                </SelectContent>
              </Select>
              {errors.state && (
                <p className="text-sm text-destructive mt-1">{errors.state.message}</p>
              )}
            </div>
          </div>
          
          <div>
            <Label htmlFor="severity" className="block text-sm font-medium text-foreground mb-1">
              Severity Level
            </Label>
            <Select onValueChange={(value) => setValue("severity", value)} defaultValue="medium">
              <SelectTrigger data-testid="select-severity">
                <SelectValue placeholder="Select severity" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="high">High - Dangerous to vehicles</SelectItem>
                <SelectItem value="medium">Medium - Causes discomfort</SelectItem>
                <SelectItem value="low">Low - Minor surface issue</SelectItem>
              </SelectContent>
            </Select>
          </div>
          
          <div>
            <Label className="block text-sm font-medium text-foreground mb-2">Upload Image</Label>
            <div
              className={`upload-zone p-6 rounded-lg text-center cursor-pointer ${
                dragOver ? "border-primary bg-primary/5" : ""
              }`}
              onDragOver={handleDragOver}
              onDragLeave={handleDragLeave}
              onDrop={handleDrop}
              onClick={() => document.getElementById("file-upload")?.click()}
              data-testid="upload-zone"
            >
              <Camera className="w-8 h-8 text-muted-foreground mb-3 mx-auto" />
              <p className="text-muted-foreground mb-1">Click to upload or drag image here</p>
              <p className="text-xs text-muted-foreground">PNG, JPG up to 10MB</p>
              <input
                type="file"
                id="file-upload"
                className="hidden"
                accept="image/*"
                onChange={handleFileUpload}
                data-testid="input-file"
              />
            </div>
          </div>
          
          <div>
            <Label htmlFor="description" className="block text-sm font-medium text-foreground mb-1">
              Description
            </Label>
            <Textarea
              id="description"
              placeholder="Describe the pothole condition..."
              rows={3}
              {...register("description")}
              data-testid="textarea-description"
            />
          </div>
          
          <div>
            <Label htmlFor="reporterName" className="block text-sm font-medium text-foreground mb-1">
              Your Name (Optional)
            </Label>
            <Input
              id="reporterName"
              placeholder="Enter your name"
              {...register("reporterName")}
              data-testid="input-reporter-name"
            />
          </div>
          
          <Button
            type="submit"
            className="w-full"
            disabled={isSubmitting}
            data-testid="button-submit-report"
          >
            <Send className="w-4 h-4 mr-2" />
            {isSubmitting ? "Submitting..." : "Submit Report"}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
