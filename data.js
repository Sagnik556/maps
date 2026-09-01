/**
 * Pollution Heatmap & Predictive Analytics Dataset
 * Authoritative data schemas for real-time air quality metrics and forecast models.
 */

const pollutionData = {
  timelineOffsets: [
    { key: 0, label: "Live Now", shortLabel: "Now", description: "Current Observed Sensors" },
    { key: 6, label: "+6 Hours", shortLabel: "+6h", description: "Near-term Dispersion Forecast" },
    { key: 12, label: "+12 Hours", shortLabel: "+12h", description: "Overnight Inversion Model" },
    { key: 24, label: "+24 Hours", shortLabel: "+24h", description: "Next-Day Peak Projection" },
    { key: 72, label: "+3 Days", shortLabel: "+3d", description: "Mid-Term Stagnation Forecast" },
    { key: 168, label: "+7 Days", shortLabel: "+7d", description: "Weekly Climate & Wind Model" }
  ],

  pollutantTypes: {
    aqi: { name: "Air Quality Index", unit: "AQI", min: 0, max: 500, defaultRadius: 35 },
    pm25: { name: "Fine Particulate Matter (PM2.5)", unit: "µg/m³", min: 0, max: 350, defaultRadius: 32 },
    pm10: { name: "Respirable Particulates (PM10)", unit: "µg/m³", min: 0, max: 500, defaultRadius: 30 },
    no2: { name: "Nitrogen Dioxide (NO2)", unit: "ppb", min: 0, max: 200, defaultRadius: 25 },
    co: { name: "Carbon Monoxide (CO)", unit: "ppm", min: 0, max: 20, defaultRadius: 20 },
    o3: { name: "Ground Ozone (O3)", unit: "ppb", min: 0, max: 180, defaultRadius: 28 }
  },

  aqiCategories: [
    { min: 0, max: 50, label: "Good", color: "#10B981", textColor: "#ffffff", risk: "Low", description: "Air quality is satisfactory, poses little or no risk." },
    { min: 51, max: 100, label: "Moderate", color: "#F59E0B", textColor: "#000000", risk: "Moderate", description: "Acceptable quality; potential concern for sensitive individuals." },
    { min: 101, max: 150, label: "Unhealthy for Sensitive", color: "#F97316", textColor: "#ffffff", risk: "Elevated", description: "Members of sensitive groups may experience health effects." },
    { min: 151, max: 200, label: "Unhealthy", color: "#EF4444", textColor: "#ffffff", risk: "High", description: "Everyone may begin to experience health effects." },
    { min: 201, max: 300, label: "Very Unhealthy", color: "#8B5CF6", textColor: "#ffffff", risk: "Severe", description: "Health alert: risk of serious health effects for all." },
    { min: 301, max: 500, label: "Hazardous", color: "#881337", textColor: "#ffffff", risk: "Critical", description: "Emergency conditions: serious risk of respiratory damage." }
  ],

  zones: [
    {
      id: "delhi-ncr",
      name: "Delhi-NCR Megacity Zone",
      country: "India",
      region: "South Asia",
      lat: 28.6139,
      lng: 77.2090,
      category: "Metropolitan & Industrial Corridor",
      primarySource: "Stubble Burning & Thermal Power",
      sourcesBreakdown: { "Stubble Burning": 38, "Vehicular Exhaust": 28, "Industrial Emissions": 18, "Construction Dust": 16 },
      description: "Severe atmospheric inversion combined with agricultural residue burning creates dense toxic smogs during seasonal shifts.",
      mitigation: ["Enforce odd-even vehicular rationing", "Halt diesel generator usage", "Deploy anti-smog water cannons"],
      forecasts: {
        0:   { aqi: 345, pm25: 220, pm10: 380, no2: 95, co: 4.2, o3: 45, windDir: "NW", windSpeed: "8 km/h", status: "Severe Peak", riskLevel: "Hazardous", growthRate: "+4.2%" },
        6:   { aqi: 378, pm25: 255, pm10: 420, no2: 110, co: 5.1, o3: 42, windDir: "NW", windSpeed: "5 km/h", status: "Critical Spike Expected", riskLevel: "Hazardous", growthRate: "+9.5%" },
        12:  { aqi: 412, pm25: 290, pm10: 465, no2: 125, co: 6.0, o3: 38, windDir: "WNW", windSpeed: "4 km/h", status: "Upcoming Extreme Emergency", riskLevel: "Hazardous", growthRate: "+19.4%" },
        24:  { aqi: 435, pm25: 315, pm10: 490, no2: 138, co: 6.5, o3: 35, windDir: "W", windSpeed: "6 km/h", status: "Projected Peak Stagnation", riskLevel: "Hazardous", growthRate: "+26.0%" },
        72:  { aqi: 310, pm25: 195, pm10: 330, no2: 85, co: 3.8, o3: 50, windDir: "WNW", windSpeed: "12 km/h", status: "Gradual Wind Clearance", riskLevel: "Hazardous", growthRate: "-10.1%" },
        168: { aqi: 240, pm25: 140, pm10: 250, no2: 68, co: 2.9, o3: 55, windDir: "SW", windSpeed: "15 km/h", status: "Moderating Air Circulation", riskLevel: "Very Unhealthy", growthRate: "-30.4%" }
      },
      trend7Days: [280, 295, 310, 330, 345, 378, 412]
    },
    {
      id: "kanpur-industrial",
      name: "Kanpur Industrial Hub",
      country: "India",
      region: "South Asia",
      lat: 26.4499,
      lng: 80.3319,
      category: "Heavy Industrial Corridor",
      primarySource: "Tanneries & Chemical Manufacturing",
      sourcesBreakdown: { "Chemical Plants": 42, "Coal Furnaces": 30, "Heavy Diesel Transport": 18, "Unpaved Roads": 10 },
      description: "High concentration of chemical processing plants and leather tanneries emitting volatile organic compounds and particulate matter.",
      mitigation: ["Mandatory scrubber installation on smokestacks", "Restrict heavy freight vehicles during daylight", "Water sprinkling on main transit arteries"],
      forecasts: {
        0:   { aqi: 295, pm25: 175, pm10: 310, no2: 88, co: 3.5, o3: 40, windDir: "W", windSpeed: "9 km/h", status: "High Risk", riskLevel: "Very Unhealthy", growthRate: "+2.1%" },
        6:   { aqi: 320, pm25: 195, pm10: 345, no2: 96, co: 3.9, o3: 38, windDir: "WNW", windSpeed: "7 km/h", status: "Upcoming Industrial Surge", riskLevel: "Hazardous", growthRate: "+8.4%" },
        12:  { aqi: 365, pm25: 235, pm10: 400, no2: 112, co: 4.8, o3: 35, windDir: "NW", windSpeed: "5 km/h", status: "Critical Plume Accumulation", riskLevel: "Hazardous", growthRate: "+23.7%" },
        24:  { aqi: 380, pm25: 250, pm10: 425, no2: 120, co: 5.2, o3: 32, windDir: "NW", windSpeed: "6 km/h", status: "Peak Contamination Forecast", riskLevel: "Hazardous", growthRate: "+28.8%" },
        72:  { aqi: 285, pm25: 165, pm10: 300, no2: 78, co: 3.2, o3: 42, windDir: "SW", windSpeed: "11 km/h", status: "Partial Dispersion", riskLevel: "Very Unhealthy", growthRate: "-3.3%" },
        168: { aqi: 215, pm25: 120, pm10: 220, no2: 60, co: 2.5, o3: 48, windDir: "S", windSpeed: "14 km/h", status: "Improved Wind Flow", riskLevel: "Very Unhealthy", growthRate: "-27.1%" }
      },
      trend7Days: [250, 265, 275, 285, 295, 320, 365]
    },
    {
      id: "mumbai-coast",
      name: "Greater Mumbai Coastal Belt",
      country: "India",
      region: "South Asia",
      lat: 19.0760,
      lng: 72.8777,
      category: "Coastal Urban Megacity",
      primarySource: "Urban Freight & Refinery Complex",
      sourcesBreakdown: { "Refineries & Ports": 35, "Traffic Congestion": 35, "Infrastructure Construction": 20, "Marine Diesel": 10 },
      description: "Coastal breeze moderates pollution, but heavy construction and petrochemical refining cause sudden localized spikes.",
      mitigation: ["Dust barrier screens at all metro construction sites", "Shore power usage for docked maritime vessels", "Traffic signal optimization"],
      forecasts: {
        0:   { aqi: 185, pm25: 105, pm10: 190, no2: 65, co: 2.1, o3: 52, windDir: "SW", windSpeed: "14 km/h", status: "Moderate-High", riskLevel: "Unhealthy", growthRate: "+1.5%" },
        6:   { aqi: 210, pm25: 125, pm10: 220, no2: 74, co: 2.5, o3: 48, windDir: "SSW", windSpeed: "10 km/h", status: "Upcoming Morning Rush Surge", riskLevel: "Very Unhealthy", growthRate: "+13.5%" },
        12:  { aqi: 245, pm25: 150, pm10: 260, no2: 86, co: 3.1, o3: 44, windDir: "S", windSpeed: "8 km/h", status: "Upcoming Inversion Build-up", riskLevel: "Very Unhealthy", growthRate: "+32.4%" },
        24:  { aqi: 220, pm25: 130, pm10: 235, no2: 78, co: 2.7, o3: 50, windDir: "WSW", windSpeed: "13 km/h", status: "Sea Breeze Relief Expected", riskLevel: "Very Unhealthy", growthRate: "+18.9%" },
        72:  { aqi: 160, pm25: 85,  pm10: 165, no2: 52, co: 1.8, o3: 58, windDir: "SW", windSpeed: "18 km/h", status: "Strong Coastal Circulation", riskLevel: "Unhealthy for Sensitive", growthRate: "-13.5%" },
        168: { aqi: 130, pm25: 65,  pm10: 130, no2: 42, co: 1.4, o3: 62, windDir: "SW", windSpeed: "20 km/h", status: "Clear Oceanic Airflow", riskLevel: "Unhealthy for Sensitive", growthRate: "-29.7%" }
      },
      trend7Days: [150, 160, 175, 180, 185, 210, 245]
    },
    {
      id: "wuhan-industrial",
      name: "Wuhan Steel & Chemical Cluster",
      country: "China",
      region: "East Asia",
      lat: 30.5928,
      lng: 114.3055,
      category: "Heavy Metallurgy & Shipping Hub",
      primarySource: "Steel Mills & Coal Power Plants",
      sourcesBreakdown: { "Steel Smelting": 45, "Coal-Fired Power": 30, "Yangtze Inland Shipping": 15, "Urban Vehicle Fleet": 10 },
      description: "Concentration of heavy metallurgical complexes near Yangtze river valley prone to particulate trapping during winter high-pressure systems.",
      mitigation: ["Cap production at steel furnaces by 30%", "Switch power plants to natural gas peaking mode", "River barge emission restrictions"],
      forecasts: {
        0:   { aqi: 215, pm25: 135, pm10: 225, no2: 78, co: 2.8, o3: 35, windDir: "NE", windSpeed: "7 km/h", status: "Severe Zone", riskLevel: "Very Unhealthy", growthRate: "+3.8%" },
        6:   { aqi: 260, pm25: 170, pm10: 275, no2: 92, co: 3.4, o3: 30, windDir: "NNE", windSpeed: "5 km/h", status: "Upcoming Heavy Smelter Accumulation", riskLevel: "Very Unhealthy", growthRate: "+20.9%" },
        12:  { aqi: 310, pm25: 210, pm10: 330, no2: 108, co: 4.2, o3: 26, windDir: "N", windSpeed: "4 km/h", status: "Upcoming Hazardous Inversion", riskLevel: "Hazardous", growthRate: "+44.1%" },
        24:  { aqi: 290, pm25: 195, pm10: 310, no2: 100, co: 3.9, o3: 30, windDir: "N", windSpeed: "6 km/h", status: "High Pressure Plateau", riskLevel: "Very Unhealthy", growthRate: "+34.8%" },
        72:  { aqi: 180, pm25: 100, pm10: 185, no2: 60, co: 2.1, o3: 45, windDir: "E", windSpeed: "12 km/h", status: "Cold Front Dispersion", riskLevel: "Unhealthy", growthRate: "-16.2%" },
        168: { aqi: 110, pm25: 55,  pm10: 115, no2: 40, co: 1.3, o3: 52, windDir: "SE", windSpeed: "16 km/h", status: "Clear Air Corridor", riskLevel: "Unhealthy for Sensitive", growthRate: "-48.8%" }
      },
      trend7Days: [170, 185, 195, 205, 215, 260, 310]
    },
    {
      id: "lahore-agricultural",
      name: "Lahore Agriculture & Brick Kiln Zone",
      country: "Pakistan",
      region: "South Asia",
      lat: 31.5204,
      lng: 74.3587,
      category: "Agricultural & Brick Production",
      primarySource: "Zig-Zag Brick Kilns & Biomass Combustion",
      sourcesBreakdown: { "Brick Kilns": 40, "Crop Residue Burning": 35, "Low-Grade Diesel Fleet": 15, "Industrial Boiler Smoke": 10 },
      description: "Traditional coal and rubber burning brick kilns surrounding urban periphery coupled with seasonal rice straw combustion.",
      mitigation: ["Immediate shutdown of non-zigzag technology brick kilns", "Subsidize mechanized seeders to eliminate stubble burning", "Commercial vehicle inspections"],
      forecasts: {
        0:   { aqi: 360, pm25: 240, pm10: 395, no2: 105, co: 4.8, o3: 32, windDir: "NW", windSpeed: "6 km/h", status: "Critical Alarm", riskLevel: "Hazardous", growthRate: "+5.1%" },
        6:   { aqi: 395, pm25: 275, pm10: 440, no2: 118, co: 5.6, o3: 28, windDir: "WNW", windSpeed: "4 km/h", status: "Upcoming Severe Emergency", riskLevel: "Hazardous", growthRate: "+9.7%" },
        12:  { aqi: 440, pm25: 325, pm10: 500, no2: 135, co: 6.8, o3: 22, windDir: "W", windSpeed: "3 km/h", status: "Extreme Peak Inversion", riskLevel: "Hazardous", growthRate: "+22.2%" },
        24:  { aqi: 465, pm25: 350, pm10: 520, no2: 145, co: 7.2, o3: 20, windDir: "W", windSpeed: "4 km/h", status: "Maximum Projected Toxic Smog", riskLevel: "Hazardous", growthRate: "+29.1%" },
        72:  { aqi: 330, pm25: 215, pm10: 360, no2: 92, co: 4.1, o3: 38, windDir: "SW", windSpeed: "9 km/h", status: "Slow Dissipation", riskLevel: "Hazardous", growthRate: "-8.3%" },
        168: { aqi: 260, pm25: 160, pm10: 280, no2: 72, co: 3.1, o3: 45, windDir: "S", windSpeed: "13 km/h", status: "Moderate Wind Clearance", riskLevel: "Very Unhealthy", growthRate: "-27.7%" }
      },
      trend7Days: [290, 310, 335, 350, 360, 395, 440]
    },
    {
      id: "kolkata-port",
      name: "Kolkata Port & Leather Complex",
      country: "India",
      region: "South Asia",
      lat: 22.5726,
      lng: 88.3639,
      category: "Port Infrastructure & Manufacturing",
      primarySource: "Heavy Maritime Shipping & Thermal Power",
      sourcesBreakdown: { "Thermal Power Stations": 36, "Port Heavy Machinery": 28, "Urban Transport": 22, "Waste Incineration": 14 },
      description: "High particulate loads driven by coal power plants in the Gangetic delta and heavy diesel maritime port machinery.",
      mitigation: ["Fly ash containment mandates at power plants", "Transition port cranes to zero-emission grid power", "Ban open municipal solid waste burning"],
      forecasts: {
        0:   { aqi: 225, pm25: 140, pm10: 240, no2: 72, co: 2.9, o3: 42, windDir: "NW", windSpeed: "8 km/h", status: "High Risk", riskLevel: "Very Unhealthy", growthRate: "+2.8%" },
        6:   { aqi: 250, pm25: 165, pm10: 270, no2: 82, co: 3.3, o3: 38, windDir: "N", windSpeed: "6 km/h", status: "Upcoming Night Inversion", riskLevel: "Very Unhealthy", growthRate: "+11.1%" },
        12:  { aqi: 285, pm25: 195, pm10: 310, no2: 95, co: 3.9, o3: 35, windDir: "NNE", windSpeed: "4 km/h", status: "Upcoming Severe Plume Shift", riskLevel: "Very Unhealthy", growthRate: "+26.6%" },
        24:  { aqi: 270, pm25: 180, pm10: 290, no2: 88, co: 3.6, o3: 40, windDir: "NE", windSpeed: "7 km/h", status: "Sustained High Pollution", riskLevel: "Very Unhealthy", growthRate: "+20.0%" },
        72:  { aqi: 190, pm25: 110, pm10: 200, no2: 58, co: 2.2, o3: 50, windDir: "SE", windSpeed: "14 km/h", status: "Bay of Bengal Breeze Relief", riskLevel: "Unhealthy", growthRate: "-15.5%" },
        168: { aqi: 145, pm25: 75,  pm10: 150, no2: 45, co: 1.6, o3: 58, windDir: "S", windSpeed: "18 km/h", status: "Clean Maritime Circulation", riskLevel: "Unhealthy for Sensitive", growthRate: "-35.5%" }
      },
      trend7Days: [180, 195, 205, 215, 225, 250, 285]
    },
    {
      id: "los-angeles-basin",
      name: "Los Angeles South Coast Air Basin",
      country: "United States",
      region: "North America",
      lat: 34.0522,
      lng: -118.2437,
      category: "Metropolitan Valley Basin",
      primarySource: "Photochemical Smog & Freeway Traffic",
      sourcesBreakdown: { "Highway Traffic": 48, "Port of LA/Long Beach": 26, "Wildfire Smoke Transport": 16, "Industrial Refineries": 10 },
      description: "Thermal mountain inversion traps nitrogen oxides and volatile organic compounds, forming intense summertime ground ozone spikes.",
      mitigation: ["Issue Spare the Air smog advisories", "Deploy zero-emission heavy-duty truck corridors", "Wildfire smoke community shelters"],
      forecasts: {
        0:   { aqi: 135, pm25: 48,  pm10: 85,  no2: 58, co: 1.8, o3: 115, windDir: "W", windSpeed: "12 km/h", status: "Moderate-High", riskLevel: "Unhealthy for Sensitive", growthRate: "+1.1%" },
        6:   { aqi: 165, pm25: 62,  pm10: 105, no2: 68, co: 2.2, o3: 142, windDir: "WSW", windSpeed: "9 km/h", status: "Upcoming Ozone Afternoon Peak", riskLevel: "Unhealthy", growthRate: "+22.2%" },
        12:  { aqi: 120, pm25: 42,  pm10: 75,  no2: 48, co: 1.4, o3: 85,  windDir: "WNW", windSpeed: "14 km/h", status: "Evening Marine Layer Cooling", riskLevel: "Unhealthy for Sensitive", growthRate: "-11.1%" },
        24:  { aqi: 150, pm25: 55,  pm10: 95,  no2: 62, co: 2.0, o3: 130, windDir: "SW", windSpeed: "10 km/h", status: "Next-Day Ozone Warning", riskLevel: "Unhealthy for Sensitive", growthRate: "+11.1%" },
        72:  { aqi: 95,  pm25: 32,  pm10: 60,  no2: 38, co: 1.1, o3: 70,  windDir: "W", windSpeed: "16 km/h", status: "Strong Onshore Flow", riskLevel: "Moderate", growthRate: "-29.6%" },
        168: { aqi: 65,  pm25: 18,  pm10: 42,  no2: 25, co: 0.8, o3: 50,  windDir: "NW", windSpeed: "20 km/h", status: "Clear Pacific Air", riskLevel: "Moderate", growthRate: "-51.8%" }
      },
      trend7Days: [110, 115, 125, 130, 135, 165, 120]
    },
    {
      id: "beijing-capital",
      name: "Beijing-Tianjin Industrial Region",
      country: "China",
      region: "East Asia",
      lat: 39.9042,
      lng: 116.4074,
      category: "Industrial Megacity Complex",
      primarySource: "Coal Heating & Gobi Dust Storms",
      sourcesBreakdown: { "Regional Coal Boilers": 38, "Transboundary Dust": 27, "Vehicular Exhaust": 20, "Heavy Manufacturing": 15 },
      description: "Surrounding Taihang and Yanshan mountain ranges trap industrial plumes during stagnant southerly wind conditions.",
      mitigation: ["Trigger Red Alert industrial shutdowns", "Dust netting over soil storage sites", "District heating fuel switching"],
      forecasts: {
        0:   { aqi: 195, pm25: 120, pm10: 210, no2: 68, co: 2.4, o3: 38, windDir: "S", windSpeed: "8 km/h", status: "High Risk Zone", riskLevel: "Unhealthy", growthRate: "+3.2%" },
        6:   { aqi: 240, pm25: 155, pm10: 255, no2: 82, co: 3.0, o3: 32, windDir: "SSW", windSpeed: "5 km/h", status: "Upcoming Southerly Inversion", riskLevel: "Very Unhealthy", growthRate: "+23.0%" },
        12:  { aqi: 285, pm25: 195, pm10: 310, no2: 96, co: 3.7, o3: 28, windDir: "SW", windSpeed: "4 km/h", status: "Upcoming Toxic Stagnation", riskLevel: "Very Unhealthy", growthRate: "+46.1%" },
        24:  { aqi: 150, pm25: 85,  pm10: 160, no2: 48, co: 1.8, o3: 45, windDir: "NW", windSpeed: "22 km/h", status: "Siberian Express Front Clearance", riskLevel: "Unhealthy for Sensitive", growthRate: "-23.0%" },
        72:  { aqi: 75,  pm25: 25,  pm10: 70,  no2: 28, co: 0.9, o3: 58, windDir: "NW", windSpeed: "28 km/h", status: "Sustained Clean North Wind", riskLevel: "Moderate", growthRate: "-61.5%" },
        168: { aqi: 110, pm25: 50,  pm10: 110, no2: 42, co: 1.4, o3: 50, windDir: "E", windSpeed: "12 km/h", status: "Moderate Rebound", riskLevel: "Unhealthy for Sensitive", growthRate: "-43.5%" }
      },
      trend7Days: [140, 155, 170, 185, 195, 240, 285]
    },
    {
      id: "dhaka-brick",
      name: "Greater Dhaka Brick Belt",
      country: "Bangladesh",
      region: "South Asia",
      lat: 23.8103,
      lng: 90.4125,
      category: "Rapid Urbanization & Kiln Grid",
      primarySource: "Fixed-Chimney Coal Brick Kilns",
      sourcesBreakdown: { "Periphery Brick Kilns": 52, "Unregulated Diesel Buses": 24, "Dust & Construction": 14, "Garbage Burning": 10 },
      description: "Thousands of informal coal brick kilns fire up in dry winter months, emitting dense black carbon clouds directly into the capital region.",
      mitigation: ["Automated emissions monitoring on brick kilns", "Pave unpaved shoulder roads", "Strict bus fleet retrofits"],
      forecasts: {
        0:   { aqi: 310, pm25: 210, pm10: 340, no2: 82, co: 3.9, o3: 35, windDir: "N", windSpeed: "6 km/h", status: "Hazardous Spike", riskLevel: "Hazardous", growthRate: "+3.9%" },
        6:   { aqi: 345, pm25: 245, pm10: 385, no2: 95, co: 4.5, o3: 30, windDir: "NNE", windSpeed: "4 km/h", status: "Upcoming Severe Plume Drift", riskLevel: "Hazardous", growthRate: "+11.2%" },
        12:  { aqi: 390, pm25: 285, pm10: 440, no2: 112, co: 5.3, o3: 25, windDir: "NE", windSpeed: "3 km/h", status: "Extreme Inversion Alert", riskLevel: "Hazardous", growthRate: "+25.8%" },
        24:  { aqi: 410, pm25: 305, pm10: 460, no2: 120, co: 5.8, o3: 22, windDir: "N", windSpeed: "5 km/h", status: "Maximum Density Stagnation", riskLevel: "Hazardous", growthRate: "+32.2%" },
        72:  { aqi: 290, pm25: 185, pm10: 310, no2: 75, co: 3.4, o3: 40, windDir: "NW", windSpeed: "10 km/h", status: "Slow North Wind Dispersal", riskLevel: "Very Unhealthy", growthRate: "-6.4%" },
        168: { aqi: 220, pm25: 130, pm10: 230, no2: 60, co: 2.6, o3: 48, windDir: "W", windSpeed: "14 km/h", status: "Moderate Ventilation", riskLevel: "Very Unhealthy", growthRate: "-29.0%" }
      },
      trend7Days: [250, 270, 285, 295, 310, 345, 390]
    },
    {
      id: "santiago-basin",
      name: "Santiago Central Valley Basin",
      country: "Chile",
      region: "South America",
      lat: -33.4489,
      lng: -70.6693,
      category: "Andean Mountain Trap Basin",
      primarySource: "Wood Stoves & Mining Transport",
      sourcesBreakdown: { "Residential Wood Burning": 45, "Urban Bus Transport": 30, "Copper Smelting Heavy Trucks": 15, "Dust": 10 },
      description: "The massive Andes wall prevents lateral dispersion of fine wood smoke and diesel soot during Chilean winter months.",
      mitigation: ["Total ban on residential wood heaters", "Industrial power reduction mandates", "Emergency vehicle restrictions"],
      forecasts: {
        0:   { aqi: 175, pm25: 98,  pm10: 170, no2: 58, co: 2.2, o3: 28, windDir: "SW", windSpeed: "5 km/h", status: "Unhealthy Zone", riskLevel: "Unhealthy", growthRate: "+2.0%" },
        6:   { aqi: 215, pm25: 132, pm10: 210, no2: 72, co: 2.8, o3: 24, windDir: "S", windSpeed: "3 km/h", status: "Upcoming Night Stagnation", riskLevel: "Very Unhealthy", growthRate: "+22.8%" },
        12:  { aqi: 250, pm25: 160, pm10: 250, no2: 85, co: 3.4, o3: 20, windDir: "SE", windSpeed: "2 km/h", status: "Upcoming Severe Inversion Peak", riskLevel: "Very Unhealthy", growthRate: "+42.8%" },
        24:  { aqi: 190, pm25: 110, pm10: 185, no2: 62, co: 2.4, o3: 32, windDir: "SW", windSpeed: "8 km/h", status: "Pacific Wind Penetration", riskLevel: "Unhealthy", growthRate: "+8.5%" },
        72:  { aqi: 110, pm25: 48,  pm10: 110, no2: 38, co: 1.3, o3: 42, windDir: "W", windSpeed: "14 km/h", status: "Moderate Ventilation", riskLevel: "Unhealthy for Sensitive", growthRate: "-37.1%" },
        168: { aqi: 70,  pm25: 22,  pm10: 65,  no2: 24, co: 0.8, o3: 50, windDir: "WSW", windSpeed: "18 km/h", status: "Clear Air Corridor", riskLevel: "Moderate", growthRate: "-60.0%" }
      },
      trend7Days: [120, 135, 150, 165, 175, 215, 250]
    },
    {
      id: "cairo-black-cloud",
      name: "Greater Cairo Industrial & Agricultural Region",
      country: "Egypt",
      region: "Middle East & North Africa",
      lat: 30.0444,
      lng: 31.2357,
      category: "Delta Basin & Desert Dust",
      primarySource: "Rice Straw Burning & Steel Foundries",
      sourcesBreakdown: { "Agricultural Residue Burning": 42, "Industrial Foundries & Cement": 30, "Old Taxi & Minibus Fleet": 18, "Sahara Dust Storms": 10 },
      description: "Annual 'Black Cloud' phenomenon caused by Nile Delta agricultural burnings trapped under warm dry desert inversion layers.",
      mitigation: ["Fines for burning agricultural waste", "Relocate illegal charcoal kilns", "Expand Cairo Metro electric network"],
      forecasts: {
        0:   { aqi: 240, pm25: 155, pm10: 260, no2: 76, co: 3.1, o3: 45, windDir: "N", windSpeed: "9 km/h", status: "High Risk Zone", riskLevel: "Very Unhealthy", growthRate: "+3.1%" },
        6:   { aqi: 275, pm25: 185, pm10: 300, no2: 88, co: 3.7, o3: 40, windDir: "NNE", windSpeed: "6 km/h", status: "Upcoming Delta Burn Plume Drift", riskLevel: "Very Unhealthy", growthRate: "+14.5%" },
        12:  { aqi: 320, pm25: 225, pm10: 350, no2: 104, co: 4.5, o3: 35, windDir: "NE", windSpeed: "4 km/h", status: "Upcoming Severe Emergency", riskLevel: "Hazardous", growthRate: "+33.3%" },
        24:  { aqi: 295, pm25: 200, pm10: 325, no2: 94, co: 4.0, o3: 40, windDir: "N", windSpeed: "8 km/h", status: "Sustained Heavy Smog", riskLevel: "Very Unhealthy", growthRate: "+22.9%" },
        72:  { aqi: 180, pm25: 105, pm10: 195, no2: 55, co: 2.1, o3: 52, windDir: "NW", windSpeed: "15 km/h", status: "Mediterranean Wind Dispersal", riskLevel: "Unhealthy", growthRate: "-25.0%" },
        168: { aqi: 135, pm25: 70,  pm10: 145, no2: 40, co: 1.5, o3: 58, windDir: "NW", windSpeed: "19 km/h", status: "Cooler Maritime Circulation", riskLevel: "Unhealthy for Sensitive", growthRate: "-43.7%" }
      },
      trend7Days: [180, 195, 210, 225, 240, 275, 320]
    },
    {
      id: "bengaluru-it-corridor",
      name: "Bengaluru Tech Corridor & Transit Grid",
      country: "India",
      region: "South Asia",
      lat: 12.9716,
      lng: 77.5946,
      category: "High-Altitude Urban Transit Hub",
      primarySource: "Vehicular Congestion & Infrastructure Dust",
      sourcesBreakdown: { "Vehicular Traffic": 55, "Road & Metro Dust": 25, "Diesel Generator Backups": 12, "Waste Burning": 8 },
      description: "Plateau city with high diesel vehicle concentration; pollution peaks along major outer ring roads and tech park transit corridors.",
      mitigation: ["Bus rapid transit lane enforcement", "Pothole repair & road sweeping", "Solar grid transition for commercial parks"],
      forecasts: {
        0:   { aqi: 140, pm25: 58,  pm10: 125, no2: 52, co: 1.9, o3: 48, windDir: "E", windSpeed: "12 km/h", status: "Moderate Risk", riskLevel: "Unhealthy for Sensitive", growthRate: "+1.2%" },
        6:   { aqi: 175, pm25: 85,  pm10: 160, no2: 68, co: 2.4, o3: 44, windDir: "ENE", windSpeed: "8 km/h", status: "Upcoming Peak Commute Rush", riskLevel: "Unhealthy", growthRate: "+25.0%" },
        12:  { aqi: 195, pm25: 100, pm10: 180, no2: 76, co: 2.8, o3: 40, windDir: "NE", windSpeed: "6 km/h", status: "Upcoming Evening Congestion Surge", riskLevel: "Unhealthy", growthRate: "+39.2%" },
        24:  { aqi: 155, pm25: 72,  pm10: 140, no2: 58, co: 2.1, o3: 50, windDir: "E", windSpeed: "13 km/h", status: "Plateau Wind Clearance", riskLevel: "Unhealthy for Sensitive", growthRate: "+10.7%" },
        72:  { aqi: 110, pm25: 42,  pm10: 95,  no2: 38, co: 1.4, o3: 56, windDir: "SE", windSpeed: "16 km/h", status: "Good Air Circulation", riskLevel: "Unhealthy for Sensitive", growthRate: "-21.4%" },
        168: { aqi: 80,  pm25: 28,  pm10: 70,  no2: 26, co: 0.9, o3: 60, windDir: "E", windSpeed: "18 km/h", status: "Optimal Breeze Corridor", riskLevel: "Moderate", growthRate: "-42.8%" }
      },
      trend7Days: [110, 120, 128, 135, 140, 175, 195]
    }
  ]
};

// Prevent mutation & export if running in Node module context
if (typeof module !== "undefined" && module.exports) {
  module.exports = pollutionData;
}