import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertPotholeSchema, insertReportSchema, insertPredictionSchema } from "@shared/schema";
import { z } from "zod";

export async function registerRoutes(app: Express): Promise<Server> {
  // Get all potholes
  app.get("/api/potholes", async (req, res) => {
    try {
      const { city, state } = req.query;
      
      let potholes;
      if (city) {
        potholes = await storage.getPotholesByCity(city as string);
      } else if (state) {
        potholes = await storage.getPotholesByState(state as string);
      } else {
        potholes = await storage.getAllPotholes();
      }
      
      res.json(potholes);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch potholes" });
    }
  });

  // Get single pothole
  app.get("/api/potholes/:id", async (req, res) => {
    try {
      const pothole = await storage.getPothole(req.params.id);
      if (!pothole) {
        return res.status(404).json({ error: "Pothole not found" });
      }
      res.json(pothole);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch pothole" });
    }
  });

  // Create new pothole
  app.post("/api/potholes", async (req, res) => {
    try {
      const validatedData = insertPotholeSchema.parse(req.body);
      const pothole = await storage.createPothole(validatedData);
      res.status(201).json(pothole);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ error: "Invalid data", details: error.errors });
      }
      res.status(500).json({ error: "Failed to create pothole" });
    }
  });

  // Update pothole status
  app.patch("/api/potholes/:id", async (req, res) => {
    try {
      const { status } = req.body;
      if (!status || !["reported", "in_progress", "repaired"].includes(status)) {
        return res.status(400).json({ error: "Invalid status" });
      }
      
      const pothole = await storage.updatePotholeStatus(req.params.id, status);
      if (!pothole) {
        return res.status(404).json({ error: "Pothole not found" });
      }
      
      res.json(pothole);
    } catch (error) {
      res.status(500).json({ error: "Failed to update pothole" });
    }
  });

  // Get recent reports
  app.get("/api/reports", async (req, res) => {
    try {
      const limit = req.query.limit ? parseInt(req.query.limit as string) : 10;
      const reports = await storage.getRecentReports(limit);
      res.json(reports);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch reports" });
    }
  });

  // Create new report
  app.post("/api/reports", async (req, res) => {
    try {
      const validatedData = insertReportSchema.parse(req.body);
      const report = await storage.createReport(validatedData);
      res.status(201).json(report);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ error: "Invalid data", details: error.errors });
      }
      res.status(500).json({ error: "Failed to create report" });
    }
  });

  // Get predictions by risk level
  app.get("/api/predictions", async (req, res) => {
    try {
      const { riskLevel } = req.query;
      
      let predictions;
      if (riskLevel) {
        predictions = await storage.getPredictionsByRisk(riskLevel as string);
      } else {
        // Get all predictions - would need to add this method to storage
        predictions = [];
      }
      
      res.json(predictions);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch predictions" });
    }
  });

  // Get statistics
  app.get("/api/statistics", async (req, res) => {
    try {
      const stats = await storage.getStatistics();
      res.json(stats);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch statistics" });
    }
  });

  // Get state distribution
  app.get("/api/analytics/state-distribution", async (req, res) => {
    try {
      const distribution = await storage.getStateDistribution();
      res.json(distribution);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch state distribution" });
    }
  });

  // File upload endpoint (placeholder for image uploads)
  app.post("/api/upload", async (req, res) => {
    try {
      // In a real implementation, this would handle file uploads using multer
      // For now, return a mock URL
      const mockImageUrl = "/uploads/pothole-" + Date.now() + ".jpg";
      res.json({ imageUrl: mockImageUrl });
    } catch (error) {
      res.status(500).json({ error: "Failed to upload image" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
