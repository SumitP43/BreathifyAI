const express = require('express');
const cors = require('cors');
const app = express();
const port = 8080;

// Enable CORS for all routes
app.use(cors());
app.use(express.json());

// Mock data for zones
const mockZones = [
  {
    id: 1,
    name: "Zone 1 - Critical Area",
    latitude: 28.6139,
    longitude: 77.2090,
    osi: 850,
    priority: "Urgent",
    areaRequired: 125.5,
    treesNeeded: 2500,
    ndvi: 0.3,
    aod: 0.8,
    temperature: 35.2
  },
  {
    id: 2,
    name: "Zone 2 - High Risk",
    latitude: 28.6200,
    longitude: 77.2150,
    osi: 780,
    priority: "High",
    areaRequired: 98.2,
    treesNeeded: 1964,
    ndvi: 0.4,
    aod: 0.6,
    temperature: 33.8
  },
  {
    id: 3,
    name: "Zone 3 - Moderate Risk",
    latitude: 28.6050,
    longitude: 77.1950,
    osi: 720,
    priority: "Medium",
    areaRequired: 76.8,
    treesNeeded: 1536,
    ndvi: 0.5,
    aod: 0.4,
    temperature: 32.1
  }
];

// Mock OSI data for different years
const mockOsiData = {
  2019: [
    { x: 0, y: 650 }, { x: 1, y: 680 }, { x: 2, y: 690 }, { x: 3, y: 710 },
    { x: 4, y: 720 }, { x: 5, y: 730 }, { x: 6, y: 740 }, { x: 7, y: 750 }
  ],
  2020: [
    { x: 0, y: 680 }, { x: 1, y: 700 }, { x: 2, y: 720 }, { x: 3, y: 740 },
    { x: 4, y: 760 }, { x: 5, y: 770 }, { x: 6, y: 780 }, { x: 7, y: 790 }
  ],
  2021: [
    { x: 0, y: 710 }, { x: 1, y: 730 }, { x: 2, y: 750 }, { x: 3, y: 770 },
    { x: 4, y: 790 }, { x: 5, y: 800 }, { x: 6, y: 810 }, { x: 7, y: 820 }
  ],
  2022: [
    { x: 0, y: 740 }, { x: 1, y: 760 }, { x: 2, y: 780 }, { x: 3, y: 800 },
    { x: 4, y: 820 }, { x: 5, y: 830 }, { x: 6, y: 840 }, { x: 7, y: 850 }
  ],
  2023: [
    { x: 0, y: 770 }, { x: 1, y: 790 }, { x: 2, y: 810 }, { x: 3, y: 830 },
    { x: 4, y: 850 }, { x: 5, y: 860 }, { x: 6, y: 870 }, { x: 7, y: 880 }
  ],
  2024: [
    { x: 0, y: 800 }, { x: 1, y: 820 }, { x: 2, y: 840 }, { x: 3, y: 860 },
    { x: 4, y: 880 }, { x: 5, y: 890 }, { x: 6, y: 900 }, { x: 7, y: 910 }
  ]
};

// API endpoints
app.get('/api/zones', (req, res) => {
  res.json(mockZones);
});

app.get('/api/osi-data/:year', (req, res) => {
  const year = req.params.year;
  const data = mockOsiData[year] || mockOsiData[2023];
  res.json(data);
});

app.get('/api/kpi', (req, res) => {
  res.json({
    averageOsi: 783.3,
    criticalZones: 1,
    oxygenDeficitIndex: 0.76,
    totalArea: 300.5,
    totalTrees: 6000
  });
});

app.get('/api/risk-distribution', (req, res) => {
  res.json([
    { name: 'Low', value: 15, color: '#10b981' },
    { name: 'Moderate', value: 25, color: '#eab308' },
    { name: 'High', value: 35, color: '#f97316' },
    { name: 'Critical', value: 25, color: '#ef4444' }
  ]);
});

app.get('/api/feature-importance', (req, res) => {
  res.json([
    { feature: 'AOD', importance: 0.35 },
    { feature: 'NDVI', importance: 0.28 },
    { feature: 'Temperature', importance: 0.22 },
    { feature: 'Year', importance: 0.15 }
  ]);
});

app.get('/health', (req, res) => {
  res.json({ status: 'OK', timestamp: new Date().toISOString() });
});

app.listen(port, () => {
  console.log(`Mock UODP API server running at http://localhost:${port}`);
});
