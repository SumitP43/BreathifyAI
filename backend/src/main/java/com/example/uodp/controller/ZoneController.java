package com.example.uodp.controller;

import com.example.uodp.model.Zone;
import com.example.uodp.service.ZoneService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api")
@CrossOrigin(origins = "http://localhost:3000")
public class ZoneController {

    @Autowired
    private ZoneService zoneService;

    @GetMapping("/zones")
    public List<Zone> getZones(@RequestParam(defaultValue = "2024") int year) {
        System.out.println("📡 API Request: GET /api/zones?year=" + year);
        List<Zone> zones = zoneService.getZonesForYear(year);
        System.out.println("📊 Returning " + zones.size() + " zones for year " + year);
        return zones;
    }

    @GetMapping("/predictions")
    public List<Zone> getPredictions() {
        System.out.println("📡 API Request: GET /api/predictions");
        List<Zone> zones = zoneService.getAllZones(); // 2024 data
        // For predictions endpoint, add some variation to predicted values
        zones.forEach(zone -> {
            zone.setPredictedOsi(zone.getPredictedOsi() + (Math.random() * 20 - 10));
        });
        System.out.println("🔮 Returning " + zones.size() + " predictions with variations");
        return zones;
    }
}
