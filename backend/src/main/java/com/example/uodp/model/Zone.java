package com.example.uodp.model;

public class Zone {
    private String id;
    private double ndvi;
    private double aod;
    private double temperature;
    private double osi;
    private double predictedOsi;
    private String riskLevel;

    public Zone() {}

    public Zone(String id, double ndvi, double aod, double temperature, double osi, double predictedOsi, String riskLevel) {
        this.id = id;
        this.ndvi = ndvi;
        this.aod = aod;
        this.temperature = temperature;
        this.osi = osi;
        this.predictedOsi = predictedOsi;
        this.riskLevel = riskLevel;
    }

    // Getters
    public String getId() { return id; }
    public double getNdvi() { return ndvi; }
    public double getAod() { return aod; }
    public double getTemperature() { return temperature; }
    public double getOsi() { return osi; }
    public double getPredictedOsi() { return predictedOsi; }
    public String getRiskLevel() { return riskLevel; }

    // Setters
    public void setId(String id) { this.id = id; }
    public void setNdvi(double ndvi) { this.ndvi = ndvi; }
    public void setAod(double aod) { this.aod = aod; }
    public void setTemperature(double temperature) { this.temperature = temperature; }
    public void setOsi(double osi) { this.osi = osi; }
    public void setPredictedOsi(double predictedOsi) { this.predictedOsi = predictedOsi; }
    public void setRiskLevel(String riskLevel) { this.riskLevel = riskLevel; }
}
