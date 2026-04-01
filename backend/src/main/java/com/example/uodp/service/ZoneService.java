package com.example.uodp.service;

import com.example.uodp.model.Zone;
import org.springframework.stereotype.Service;

import java.io.BufferedReader;
import java.io.FileReader;
import java.io.IOException;
import java.util.ArrayList;
import java.util.List;

@Service
public class ZoneService {

    private static final String CSV_FILE_PATH_2024 = "/Users/bharatrathore/Desktop/expand/Bharat Data/padhai/B.Tech/sem 6/PBL 4 CSP390/hackathon-satellite-osi-monitor-master/public/dataset/Delhi_2024_OSI_Prediction.csv";

    public List<Zone> getAllZones() {
        return getZonesForYear(2024); // Default to 2024 prediction data
    }

    public List<Zone> getZonesForYear(int year) {
        List<Zone> zones = new ArrayList<>();
        String csvFilePath;
        
        if (year == 2024) {
            csvFilePath = "/Users/bharatrathore/Desktop/expand/Bharat Data/padhai/B.Tech/sem 6/PBL 4 CSP390/hackathon-satellite-osi-monitor-master/public/dataset/Delhi_2024_OSI_Prediction.csv";
        } else {
            csvFilePath = "/Users/bharatrathore/Desktop/expand/Bharat Data/padhai/B.Tech/sem 6/PBL 4 CSP390/hackathon-satellite-osi-monitor-master/public/dataset/Delhi_1km_Final_OSI_Professional_" + year + ".csv";
        }
        
        try {
            System.out.println("🔄 Reading CSV file: " + csvFilePath);
            
            BufferedReader reader = new BufferedReader(new FileReader(csvFilePath));
            String line;
            boolean isHeader = true;
            int count = 0;
            
            while ((line = reader.readLine()) != null) {
                if (isHeader) {
                    isHeader = false;
                    continue; // Skip header row
                }
                
                String[] values = parseCSVLine(line);
                if (values.length >= 8) { // Handle historical (8 cols) and prediction (10 cols) CSV files
                    try {
                        Zone zone = new Zone();
                        zone.setId(values[0]); // system:index
                        zone.setAod(Double.parseDouble(values[1])); // AOD
                        zone.setNdvi(Double.parseDouble(values[2])); // NDVI
                        zone.setOsi(Double.parseDouble(values[3])); // OSI
                        zone.setRiskLevel(values[4]); // Risk_Level
                        zone.setTemperature(Double.parseDouble(values[5])); // Temp
                        
                        // Handle both historical and prediction CSVs
                        if (values.length > 8 && values[8] != null && !values[8].isEmpty()) {
                            // Prediction CSV has Predicted_OSI_2024 at index 8
                            zone.setPredictedOsi(Double.parseDouble(values[8]));
                        } else {
                            // Historical CSV - use OSI as predicted OSI
                            zone.setPredictedOsi(zone.getOsi());
                        }
                        
                        zones.add(zone);
                        count++;
                        
                        // Load ALL zones - remove limit for full functionality
                    } catch (NumberFormatException e) {
                        System.err.println("⚠️ Error parsing line: " + line);
                    }
                }
            }
            
            reader.close();
            System.out.println("✅ Successfully loaded " + zones.size() + " zones from CSV");
            
        } catch (IOException e) {
            System.err.println("❌ Error reading CSV file: " + e.getMessage());
            e.printStackTrace();
            // Return empty list if file not found or error occurs
            return new ArrayList<>();
        }
        
        return zones;
    }
    
    private String[] parseCSVLine(String line) {
        // Simple CSV parser - handles quoted fields
        List<String> values = new ArrayList<>();
        StringBuilder currentValue = new StringBuilder();
        boolean inQuotes = false;
        
        for (int i = 0; i < line.length(); i++) {
            char c = line.charAt(i);
            
            if (c == '"') {
                inQuotes = !inQuotes;
            } else if (c == ',' && !inQuotes) {
                values.add(currentValue.toString());
                currentValue = new StringBuilder();
            } else {
                currentValue.append(c);
            }
        }
        
        // Add the last value
        values.add(currentValue.toString());
        
        return values.toArray(new String[0]);
    }
}
