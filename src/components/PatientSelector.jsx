import React from 'react';

/**
 * Patient Selector Component
 * Dropdown to select different patients and view their 3D models
 */
const PatientSelector = ({ patients, selectedPatient, onSelectPatient }) => {
  const handleChange = (event) => {
    const patientId = event.target.value;
    const patient = patients.find(p => p.id === patientId);
    if (onSelectPatient) {
      onSelectPatient(patient);
    }
  };

  return (
    <div style={styles.container}>
      <label style={styles.label}>Select Patient:</label>
      <select
        value={selectedPatient?.id || ''}
        onChange={handleChange}
        style={styles.select}
      >
        <option value="">-- Select a Patient --</option>
        {patients.map(patient => (
          <option key={patient.id} value={patient.id}>
            {patient.name} - {patient.age}y, {patient.gender}
          </option>
        ))}
      </select>
      
      {selectedPatient && (
        <div style={styles.patientInfo}>
          <h3 style={styles.patientName}>{selectedPatient.name}</h3>
          <div style={styles.patientDetails}>
            <span>Age: {selectedPatient.age}</span>
            <span style={styles.separator}>•</span>
            <span>Gender: {selectedPatient.gender}</span>
            <span style={styles.separator}>•</span>
            <span>Conditions: {selectedPatient.conditions.length}</span>
          </div>
        </div>
      )}
    </div>
  );
};

const styles = {
  container: {
    padding: '20px',
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    borderBottom: '2px solid rgba(255, 255, 255, 0.2)',
    color: 'white'
  },
  label: {
    display: 'block',
    marginBottom: '10px',
    fontSize: '14px',
    fontWeight: 'bold',
    textTransform: 'uppercase',
    letterSpacing: '1px'
  },
  select: {
    width: '100%',
    padding: '12px 15px',
    fontSize: '16px',
    border: '2px solid rgba(255, 255, 255, 0.3)',
    borderRadius: '8px',
    background: 'rgba(255, 255, 255, 0.95)',
    color: '#333',
    cursor: 'pointer',
    outline: 'none',
    transition: 'all 0.3s ease',
    fontFamily: 'inherit'
  },
  patientInfo: {
    marginTop: '15px',
    padding: '15px',
    background: 'rgba(255, 255, 255, 0.1)',
    borderRadius: '8px',
    backdropFilter: 'blur(10px)'
  },
  patientName: {
    margin: '0 0 10px 0',
    fontSize: '20px',
    fontWeight: 'bold'
  },
  patientDetails: {
    fontSize: '14px',
    opacity: 0.9
  },
  separator: {
    margin: '0 10px',
    opacity: 0.5
  }
};

export default PatientSelector;

