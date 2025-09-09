import { type Pothole, type InsertPothole, type Report, type InsertReport, type Prediction, type InsertPrediction } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  // Pothole operations
  getPothole(id: string): Promise<Pothole | undefined>;
  getPotholesByCity(city: string): Promise<Pothole[]>;
  getPotholesByState(state: string): Promise<Pothole[]>;
  getAllPotholes(): Promise<Pothole[]>;
  createPothole(pothole: InsertPothole): Promise<Pothole>;
  updatePotholeStatus(id: string, status: string): Promise<Pothole | undefined>;
  
  // Report operations
  getReport(id: string): Promise<Report | undefined>;
  getRecentReports(limit?: number): Promise<Report[]>;
  createReport(report: InsertReport): Promise<Report>;
  
  // Prediction operations
  getPrediction(id: string): Promise<Prediction | undefined>;
  getPredictionsByRisk(riskLevel: string): Promise<Prediction[]>;
  getAllPredictions(): Promise<Prediction[]>;
  createPrediction(prediction: InsertPrediction): Promise<Prediction>;
  
  // Analytics
  getStatistics(): Promise<{
    totalPotholes: number;
    repairedPotholes: number;
    averageRepairTime: number;
    predictionAccuracy: number;
  }>;
  
  getStateDistribution(): Promise<Array<{ state: string; count: number }>>;
}

export class MemStorage implements IStorage {
  private potholes: Map<string, Pothole>;
  private reports: Map<string, Report>;
  private predictions: Map<string, Prediction>;

  constructor() {
    this.potholes = new Map();
    this.reports = new Map();
    this.predictions = new Map();
    
    // Initialize with some sample data for Indian cities
    this.initializeSampleData();
  }

  private initializeSampleData() {
    // Sample potholes in major Indian cities
    const samplePotholes: Array<Omit<Pothole, 'id'>> = [
      {
        location: "Linking Road, Bandra West",
        city: "Mumbai",
        state: "Maharashtra",
        latitude: 19.0596,
        longitude: 72.8295,
        severity: "high",
        description: "Large pothole near Shoppers Stop junction",
        imageUrl: null,
        status: "reported",
        reportedBy: "Rajesh Kumar",
        createdAt: new Date(Date.now() - 2 * 60 * 60 * 1000), // 2 hours ago
        updatedAt: new Date(Date.now() - 2 * 60 * 60 * 1000),
      },
      {
        location: "MG Road, Commercial Street",
        city: "Bengaluru",
        state: "Karnataka",
        latitude: 12.9716,
        longitude: 77.5946,
        severity: "medium",
        description: "Multiple small potholes near Brigade Road intersection",
        imageUrl: null,
        status: "in_progress",
        reportedBy: "Priya Sharma",
        createdAt: new Date(Date.now() - 5 * 60 * 60 * 1000), // 5 hours ago
        updatedAt: new Date(Date.now() - 1 * 60 * 60 * 1000),
      },
      {
        location: "Connaught Place, Rajiv Chowk",
        city: "New Delhi",
        state: "Delhi",
        latitude: 28.6304,
        longitude: 77.2177,
        severity: "low",
        description: "Surface wear near metro station",
        imageUrl: null,
        status: "repaired",
        reportedBy: "Amit Singh",
        createdAt: new Date(Date.now() - 24 * 60 * 60 * 1000), // 1 day ago
        updatedAt: new Date(Date.now() - 12 * 60 * 60 * 1000),
      }
    ];

    samplePotholes.forEach(pothole => {
      const id = randomUUID();
      this.potholes.set(id, { ...pothole, id });
    });

    // Sample predictions
    const samplePredictions: Array<Omit<Prediction, 'id'>> = [
      {
        location: "Western Express Highway (Bandra-Andheri stretch)",
        city: "Mumbai",
        state: "Maharashtra",
        riskLevel: "high",
        confidence: 92,
        predictedDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000), // Next week
        factors: JSON.stringify(["heavy_traffic", "monsoon_season", "poor_drainage"]),
        createdAt: new Date(),
      },
      {
        location: "Powai Lake Road",
        city: "Mumbai",
        state: "Maharashtra",
        riskLevel: "critical",
        confidence: 87,
        predictedDate: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000), // 3 days
        factors: JSON.stringify(["weather_impact", "soil_conditions"]),
        createdAt: new Date(),
      }
    ];

    samplePredictions.forEach(prediction => {
      const id = randomUUID();
      this.predictions.set(id, { ...prediction, id });
    });
  }

  async getPothole(id: string): Promise<Pothole | undefined> {
    return this.potholes.get(id);
  }

  async getPotholesByCity(city: string): Promise<Pothole[]> {
    return Array.from(this.potholes.values()).filter(pothole => 
      pothole.city.toLowerCase() === city.toLowerCase()
    );
  }

  async getPotholesByState(state: string): Promise<Pothole[]> {
    return Array.from(this.potholes.values()).filter(pothole => 
      pothole.state.toLowerCase() === state.toLowerCase()
    );
  }

  async getAllPotholes(): Promise<Pothole[]> {
    return Array.from(this.potholes.values());
  }

  async createPothole(insertPothole: InsertPothole): Promise<Pothole> {
    const id = randomUUID();
    const now = new Date();
    const pothole: Pothole = {
      ...insertPothole,
      id,
      status: "reported",
      createdAt: now,
      updatedAt: now,
      description: insertPothole.description || null,
      imageUrl: insertPothole.imageUrl || null,
      reportedBy: insertPothole.reportedBy || null,
    };
    this.potholes.set(id, pothole);
    return pothole;
  }

  async updatePotholeStatus(id: string, status: string): Promise<Pothole | undefined> {
    const pothole = this.potholes.get(id);
    if (!pothole) return undefined;
    
    const updatedPothole = { ...pothole, status, updatedAt: new Date() };
    this.potholes.set(id, updatedPothole);
    return updatedPothole;
  }

  async getReport(id: string): Promise<Report | undefined> {
    return this.reports.get(id);
  }

  async getRecentReports(limit: number = 10): Promise<Report[]> {
    return Array.from(this.reports.values())
      .sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime())
      .slice(0, limit);
  }

  async createReport(insertReport: InsertReport): Promise<Report> {
    const id = randomUUID();
    const report: Report = {
      ...insertReport,
      id,
      potholeId: null,
      createdAt: new Date(),
      description: insertReport.description || null,
      imageUrl: insertReport.imageUrl || null,
      reporterName: insertReport.reporterName || null,
    };
    this.reports.set(id, report);
    return report;
  }

  async getPrediction(id: string): Promise<Prediction | undefined> {
    return this.predictions.get(id);
  }

  async getPredictionsByRisk(riskLevel: string): Promise<Prediction[]> {
    return Array.from(this.predictions.values()).filter(prediction => 
      prediction.riskLevel === riskLevel
    );
  }

  async createPrediction(insertPrediction: InsertPrediction): Promise<Prediction> {
    const id = randomUUID();
    const prediction: Prediction = {
      ...insertPrediction,
      id,
      createdAt: new Date(),
      predictedDate: insertPrediction.predictedDate || null,
      factors: insertPrediction.factors || null,
    };
    this.predictions.set(id, prediction);
    return prediction;
  }

  async getAllPredictions(): Promise<Prediction[]> {
    return Array.from(this.predictions.values());
  }
  
  async getStatistics(): Promise<{
    totalPotholes: number;
    repairedPotholes: number;
    averageRepairTime: number;
    predictionAccuracy: number;
  }> {
    const allPotholes = Array.from(this.potholes.values());
    const totalPotholes = allPotholes.length;
    const repairedPotholes = allPotholes.filter(p => p.status === "repaired").length;
    
    return {
      totalPotholes,
      repairedPotholes,
      averageRepairTime: 4.2, // days
      predictionAccuracy: 87, // percentage
    };
  }

  async getStateDistribution(): Promise<Array<{ state: string; count: number }>> {
    const stateMap = new Map<string, number>();
    
    Array.from(this.potholes.values()).forEach(pothole => {
      const current = stateMap.get(pothole.state) || 0;
      stateMap.set(pothole.state, current + 1);
    });
    
    return Array.from(stateMap.entries()).map(([state, count]) => ({ state, count }));
  }
}

export const storage = new MemStorage();
