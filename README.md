# 3D Medical Body Visualization System

## Overview

An interactive 3D body model visualization system built with React and Three.js that maps symptoms, tests, and diseases to specific organs, providing visual representation of patient conditions.

## Features

✅ **3D Interactive Body Model** - Fully rotatable and zoomable 3D visualization
✅ **Symptom-to-Organ Mapping** - Comprehensive database linking medical conditions to affected organs
✅ **Multi-Patient Support** - Individual 3D models for each patient
✅ **Multiple Condition Handling** - Highlights multiple organs simultaneously
✅ **Color-Coded Severity** - Visual indication of condition severity
✅ **Intuitive UI** - Easy patient switching and condition viewing

## Technology Stack

- **React.js** - Frontend framework
- **Three.js** - 3D graphics library
- **React Three Fiber** - React renderer for Three.js
- **@react-three/drei** - Useful helpers for React Three Fiber
- **Vite** - Build tool and development server

## Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## Project Structure

```
├── src/
│   ├── components/
│   │   ├── BodyModel.jsx          # Main 3D body model component
│   │   ├── Organ.jsx              # Individual organ component
│   │   ├── PatientSelector.jsx   # Patient selection UI
│   │   └── ConditionPanel.jsx    # Patient condition details panel
│   ├── data/
│   │   ├── symptomMapping.js     # Symptom-to-organ mappings
│   │   ├── patientData.js        # Sample patient data
│   │   └── organPositions.js     # 3D positions for organs
│   ├── utils/
│   │   ├── organHighlighter.js   # Highlighting logic
│   │   └── colorSchemes.js       # Color coding system
│   ├── App.jsx                    # Main application component
│   └── main.jsx                   # Entry point
├── public/
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

## Usage

### Adding a New Patient

```javascript
const newPatient = {
  id: "patient-004",
  name: "Jane Smith",
  age: 45,
  conditions: [
    {
      type: "symptom",
      name: "chest pain",
      severity: "high",
      description: "Sharp pain in chest area"
    }
  ]
};
```

### Adding New Symptom Mappings

```javascript
const symptomMapping = {
  "chest pain": {
    affectedOrgans: ["heart", "lungs"],
    color: "#FF4444",
    severity: "high"
  }
};
```

## How It Works

1. **Patient Selection**: Choose a patient from the dropdown
2. **Condition Analysis**: System analyzes patient's symptoms/diseases
3. **Organ Mapping**: Maps conditions to affected organs
4. **3D Visualization**: Highlights affected organs in 3D model
5. **Color Coding**: Uses colors to indicate severity and type

## Color Scheme

- 🔴 **Red**: Acute pain, inflammation, critical conditions
- 🟠 **Orange**: Moderate concerns, warnings
- 🟡 **Yellow**: Mild symptoms
- 🔵 **Blue**: Cold-related symptoms
- 🟢 **Green**: Healing, positive indicators
- 🟣 **Purple**: Chronic conditions

## Key Features Explained

### Multi-Condition Support
When a patient has multiple conditions, the system:
- Highlights all affected organs
- Uses different colors for different conditions
- Blends colors when same organ affected by multiple conditions

### Interactive Controls
- **Rotate**: Click and drag
- **Zoom**: Mouse wheel or pinch
- **Reset View**: Double click

### Responsive Design
- Works on desktop, tablet, and mobile devices
- Adaptive quality settings for performance
- Touch-friendly controls

## Future Enhancements

- [ ] Medical-grade 3D models with anatomical accuracy
- [ ] Integration with EHR systems
- [ ] AI-powered symptom analysis
- [ ] VR/AR support for immersive visualization
- [ ] Timeline view showing condition progression
- [ ] Export reports as PDF
- [ ] Multi-language support
- [ ] Doctor annotations on 3D model

## Browser Support

- Chrome (recommended)
- Firefox
- Safari
- Edge

## Performance Considerations

- Optimized rendering with instanced meshes
- Level of Detail (LOD) for complex organs
- Efficient state management
- Lazy loading for organ models

## Medical Disclaimer

⚠️ This is a visualization tool for educational and demonstration purposes. It should not be used for actual medical diagnosis or treatment. Always consult qualified healthcare professionals for medical advice.

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

MIT License - feel free to use this project for learning and development purposes.

## Contact

For questions or feedback, please open an issue on GitHub.

---

**Note**: This project demonstrates the technical approach to medical visualization. For production use, please ensure compliance with medical data regulations (HIPAA, GDPR, etc.).

