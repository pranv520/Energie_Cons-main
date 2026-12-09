# Smart Home Builder + EnerGenie
## AI-Powered Smart Home Energy Optimization & Renewable Intelligence Platform

> **Transform static house blueprints into intelligent, sustainable, energy-efficient smart homes using AI, Machine Learning, Computer Vision/OCR, and Hybrid Renewable Energy Infrastructure.**

---

## 🌟 Core System Architecture

Smart Home Builder + EnerGenie is an end-to-end decision-making and spatial energy modeling platform that answers critical architectural and engineering questions:
1. *How should I design and zone my home for maximum energy efficiency?*
2. *What IoT smart sensors and automated climate controls should be installed?*
3. *How much energy will each room consume and what is the HVAC load?*
4. *How much usable rooftop solar capacity is available on my blueprint?*
5. *Should I install Solar, Battery, or a Solar+Wind+Battery Hybrid System?*
6. *When should I dispatch smart appliances to minimize grid dependency and eliminate high Time-of-Use (TOU) tariffs?*
7. *How much money, grid electricity, and carbon emissions can I save?*

```
                                  ┌───────────────────────────┐
                                  │  House Blueprint Drawing  │
                                  │  (Upload / OCR Geometry)  │
                                  └─────────────┬─────────────┘
                                                │
                                                ▼
                        ┌───────────────────────────────────────────────┐
                        │   OCR & Computer Vision Spatial Segmentation  │
                        │   (Room Bounds, Area sq.ft, HVAC Zones)       │
                        └───────┬───────────────────────────────┬───────┘
                                │                               │
                                ▼                               ▼
                ┌───────────────────────────────┐  ┌───────────────────────────────┐
                │ ML Energy & HVAC Load Engine  │  │ Blueprint Rooftop Spatial PV  │
                │ (Psychrometrics & Room kWh/d) │  │ (Usable Area, Setbacks, Azim) │
                └───────────────┬───────────────┘  └────────────┬──────────────────┘
                                │                               │
                                └───────────────┬───────────────┘
                                                │
                                                ▼
                        ┌───────────────────────────────────────────────┐
                        │        EnerGenie Renewable Intelligence       │
                        │ ┌───────────────────────────────────────────┐ │
                        │ │ 1. Solar Clear-Sky Irradiance Model       │ │
                        │ │ 2. Wind Weibull Feasibility Guardrail     │ │
                        │ │ 3. 4-Way Hybrid System Comparison Matrix  │ │
                        │ │ 4. LiFePO4 Battery Storage Sizing (DoD)   │ │
                        │ └───────────────────────────────────────────┘ │
                        └───────────────────────┬───────────────────────┘
                                                │
                                                ▼
                        ┌───────────────────────────────────────────────┐
                        │    WindSol-Inspired Residential Hybrid Node   │
                        │     (Dynamic 5-Tier Energy Dispatch Logic)    │
                        └───────┬───────────────────────────────┬───────┘
                                │                               │
                                ▼                               ▼
                ┌───────────────────────────────┐  ┌───────────────────────────────┐
                │ 24-Hour Multi-Curve Simulator │  │ Smart Appliance Dispatch (DR) │
                │ (Solar, Wind, Load, SoC, Grid)│  │ (EV Sync, Heat Pump, Pre-cool)│
                └───────────────┬───────────────┘  └────────────┬──────────────────┘
                                │                               │
                                └───────────────┬───────────────┘
                                                │
                                                ▼
                        ┌───────────────────────────────────────────────┐
                        │ EnerGenie Sustainability Score (0 - 100)      │
                        │ & Scope 1/2 Carbon Decarbonization Waterfall  │
                        └───────────────────────────────────────────────┘
```

---

## 🚀 Key Modules & Feature Highlights

### 1. Blueprint Upload & Deep Neural OCR Studio
- **Dual Mode**: Choose from 4 architect-designed blueprints (*Modern 3BHK Eco-Villa*, *Suburban 2-Story Residence*, *Urban Smart Flat*, *Net-Zero Luxury Residence*) or drag-and-drop custom blueprint files (`.png`, `.jpg`, `.svg`, `.pdf`).
- **Computer Vision Extraction**: Detects room boundaries, labels (*Living Room*, *Master Suite*, *Chef Kitchen*, *Home Office*, *Garage EV Hub*), and square footage.
- **Interactive 2D Floor Plan Canvas**: Select any zone to tune insulation grades (*Standard*, *High Performance*, *Eco-Insulated*), inspect HVAC sensible/latent cooling loads, and view multi-mode heatmaps:
  * 📐 **Architectural Mode**
  * 🔥 **Thermal HVAC Load Heatmap**
  * ⚡ **Energy Density Heatmap (kWh/sq.ft)**
  * 📡 **IoT Sensor Coverage Mesh**

### 2. Blueprint-Based Rooftop Analysis
- Calculates **Total House Footprint** $\rightarrow$ **Net Usable Rooftop Area** factoring in 3 ft safety setbacks, roof pitch, and mechanical roof obstructions.
- Interactive modular PV panel grid visualizer rendering 400W monocrystalline modules with optimal southern Azimuth ($180^\circ$) and tilt angle.

### 3. EnerGenie Renewable Intelligence
- **Solar Potential Dashboard**: Recommended kWp capacity, estimated daily ($30-35\text{ kWh}$), monthly ($900-1050\text{ kWh}$), and annual generation with irradiance modeling based on local Peak Sun Hours (PSH).
- **Wind Energy Assessment Module & Technical Credibility Guardrail**:
  * If mean wind speed $< 4.5\text{ m/s}$: AI explicitly advises: *"Wind energy is not recommended for this location. Rooftop solar provides a significantly higher return on investment."*
  * If mean wind speed $> 5.5\text{ m/s}$: Recommends a $2.5\text{ kW}$ micro-wind turbine with **Solar + Wind Complementarity** (generating during night hours and cloudy seasons).
- **4-Way Hybrid System Comparison Engine**:
  * Compares: **Option 1: Grid Only**, **Option 2: Solar Only**, **Option 3: Solar + Battery**, and **Option 4: Solar + Wind + Battery (WindSol Node)**.
  * Compares Installation Cost, 30% Federal ITC, Annual Generation, Grid Dependency %, Battery Backup Hours, Annual Bill Savings, and Amortized Payback Period.
- **Battery Storage Planning**: Recommends LiFePO4 battery capacity ($5-20\text{ kWh}$) with $90\%$ Depth of Discharge (DoD) and calculates whole-home vs critical load backup durations.

### 4. WindSol-Inspired Residential Hybrid Energy Node
- Real-time animated energy flow diagram illustrating dynamic flux particles between:
  $$\text{Solar PV} \longrightarrow \text{AI Inverter Gateway} \longrightarrow \text{Home Load}$$
  $$\text{Micro-Wind} \longrightarrow \text{AI Gateway} \longrightarrow \text{Battery Storage}$$
  $$\text{Battery Storage} \longleftrightarrow \text{AI Gateway} \longleftrightarrow \text{Utility Grid Backup}$$
- 5-Tier Dispatch Decision Engine responding to live simulation time.

### 5. 24-Hour Energy Simulation & Interactive Timeline
- 24-Hour synchronized time scrubber ($00:00$ to $23:59$) with Play/Pause animation and variable playback speeds ($1\times$, $5\times$, $20\times$).
- Synchronized multi-curve Area Chart tracking Solar Generation, Wind Generation, Home Load, Battery State-of-Charge ($\text{SoC}\%$), and Net Grid Power.
- Key Milestones: 6:00 AM (Solar onset) $\rightarrow$ 12:00 PM (Solar peak) $\rightarrow$ 2:00 PM (Battery 100% full, EV charging active) $\rightarrow$ 6:00 PM (Evening battery discharge) $\rightarrow$ 11:00 PM (Nocturnal battery support).

### 6. Smart Appliance Scheduling (AI Demand Response)
- Direct matching of high-power appliances (Level 2 EV Charging @ 7.2 kW, Heat Pump Water Heater @ 2.2 kW, Dishwasher @ 1.8 kW, HVAC Pre-cooling @ 3.4 kW) to peak solar generation windows to absorb $100\%$ free green energy.
- Real-time AI advisory alerts.

### 7. EnerGenie Sustainability Score (0 - 100) & Carbon Abatement
- Multi-dimensional rating across 5 pillars: *Energy Efficiency*, *Renewable Fraction*, *Grid Independence*, *Smart Automation*, and *Carbon Abatement*.
- Carbon Footprint Waterfall: Baseline Grid ($4.8\text{ t CO}_2/\text{yr}$) $\rightarrow$ Smart Automation ($3.7\text{ t}$) $\rightarrow$ Solar Only ($1.8\text{ t}$) $\rightarrow$ Solar + Battery Hybrid ($0.4\text{ t}$).

### 8. Executive Printable Feasibility Report
- One-click export modal generating an ISO 50001 energy audit-aligned executive summary ready for PDF download or printing.

---

## 🛠️ Technology Stack

- **Frontend**: Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS v4, Lucide Icons, Recharts, Canvas-Confetti
- **Computer Vision & OCR**: Canvas spatial heuristic parser + Python PyTesseract / OpenCV bridge
- **Backend & ML Engine**: Python 3.12, FastAPI, scikit-learn, NumPy, Pandas, Uvicorn
- **Physics Models**: Solar Clear-Sky Irradiance (Perez / ASHRAE model), Wind Weibull power curves, HVAC Psychrometric sensible/latent loads, LiFePO4 battery degradation and SoC dispatching

---

## 💻 How to Run Locally

### 1. Run the Web Application
```bash
# In project root:
npm install
npm run dev
```
Open **[http://localhost:3000](http://localhost:3000)** in your browser.

### 2. Run the Python ML Engine (Optional Backend Service)
```bash
# In project root:
cd ml_engine
pip install -r requirements.txt
python api.py
```
FastAPI documentation will be available at **[http://localhost:8000/docs](http://localhost:8000/docs)**.
