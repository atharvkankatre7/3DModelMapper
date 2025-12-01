import React, { useState } from 'react';
import BodyModel from './components/BodyModel';
import PatientSelector from './components/PatientSelector';
import ConditionPanel from './components/ConditionPanel';
import ModelUploader from './components/ModelUploader';
import { patients } from './data/patientData';
import './App.css';

/**
 * Main Application Component
 * Coordinates the 3D body visualization with patient data and UI
 * Supports custom 3D model uploads
 */
function App() {
  const [selectedPatient, setSelectedPatient] = useState(patients[0]);
  const [selectedOrgan, setSelectedOrgan] = useState(null);
  const [hoveredOrgan, setHoveredOrgan] = useState(null);
  const [customModel, setCustomModel] = useState(null);

  const handlePatientSelect = (patient) => {
    setSelectedPatient(patient);
    setSelectedOrgan(null); // Reset organ selection when patient changes
  };

  const handleOrganClick = (organName, conditions) => {
    setSelectedOrgan(organName);
    console.log(`Clicked organ: ${organName}`, conditions);
  };

  const handleOrganHover = (organName, isHovering) => {
    setHoveredOrgan(isHovering ? organName : null);
  };

  const handleModelUpload = (modelData) => {
    setCustomModel(modelData);
    console.log('Custom model uploaded:', modelData);
  };

  return (
    <div className="app-container">
      {/* Header */}
      <header className="app-header">
        <div className="header-content">
          <h1 className="app-title">
            <span className="title-icon">🏥</span>
            3D Medical Body Visualization System
          </h1>
          <p className="app-subtitle">
            Interactive symptom and disease mapping to human anatomy
          </p>
        </div>
      </header>

      {/* Patient Selector */}
      <PatientSelector
        patients={patients}
        selectedPatient={selectedPatient}
        onSelectPatient={handlePatientSelect}
      />

      {/* Main Content Area */}
      <div className="main-content">
        {/* Left Panel - 3D Visualization */}
        <div className="visualization-panel">
          <BodyModel
            patient={selectedPatient}
            onOrganClick={handleOrganClick}
            onOrganHover={handleOrganHover}
            customModel={customModel}
          />
          
          {/* Patient Info Overlay on 3D view */}
          {selectedPatient && (
            <div className="patient-info-overlay">
              <div className="overlay-badge">
                <strong>{selectedPatient.name}</strong>
                <span className="badge-separator">•</span>
                <span>{selectedPatient.conditions.length} condition(s)</span>
                {customModel && (
                  <>
                    <span className="badge-separator">•</span>
                    <span className="custom-model-badge">📁 Custom Model</span>
                  </>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Right Panel - Conditions & Details */}
        <div className="details-panel">
          {/* Model Uploader Section */}
          <ModelUploader 
            onModelUpload={handleModelUpload}
            currentModel={customModel}
          />
          
          {/* Condition Panel */}
          <ConditionPanel
            patient={selectedPatient}
            selectedOrgan={selectedOrgan}
          />
        </div>
      </div>

      {/* Footer */}
      <footer className="app-footer">
        <p>
          ⚠️ <strong>Medical Disclaimer:</strong> This is a demonstration tool for educational purposes only. 
          Not intended for actual medical diagnosis or treatment.
        </p>
        <p className="footer-tech">
          Built with React • Three.js • React Three Fiber
        </p>
      </footer>
    </div>
  );
}

export default App;

