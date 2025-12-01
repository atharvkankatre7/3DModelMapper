// Sample patient data with various medical conditions
// Each patient has unique conditions that will be visualized on their 3D model

export const patients = [
  {
    id: "patient-001",
    name: "John Doe",
    age: 45,
    gender: "Male",
    conditions: [
      {
        type: "symptom",
        name: "sharp abdominal pain",
        severity: "high",
        description: "Experiencing sharp and worsening pain in the lower right abdomen",
        dateReported: "2024-11-28"
      },
      {
        type: "symptom",
        name: "nausea",
        severity: "moderate",
        description: "Persistent nausea for the past 2 days",
        dateReported: "2024-11-27"
      }
    ]
  },
  {
    id: "patient-002",
    name: "Sarah Smith",
    age: 62,
    gender: "Female",
    conditions: [
      {
        type: "symptom",
        name: "chest pain",
        severity: "high",
        description: "Severe chest pain radiating to left arm",
        dateReported: "2024-11-30"
      },
      {
        type: "symptom",
        name: "shortness of breath",
        severity: "high",
        description: "Difficulty breathing, especially during physical activity",
        dateReported: "2024-11-30"
      },
      {
        type: "test",
        name: "abnormal ecg",
        severity: "moderate",
        description: "ECG showing irregular heart rhythm",
        dateReported: "2024-11-30"
      }
    ]
  },
  {
    id: "patient-003",
    name: "Michael Johnson",
    age: 38,
    gender: "Male",
    conditions: [
      {
        type: "disease",
        name: "pneumonia",
        severity: "high",
        description: "Bacterial pneumonia affecting both lungs",
        dateReported: "2024-11-25"
      },
      {
        type: "symptom",
        name: "cough",
        severity: "moderate",
        description: "Persistent cough with green sputum",
        dateReported: "2024-11-24"
      },
      {
        type: "symptom",
        name: "difficulty breathing",
        severity: "high",
        description: "Labored breathing with wheezing",
        dateReported: "2024-11-25"
      }
    ]
  },
  {
    id: "patient-004",
    name: "Emily Davis",
    age: 29,
    gender: "Female",
    conditions: [
      {
        type: "disease",
        name: "kidney stones",
        severity: "high",
        description: "Multiple stones in right kidney",
        dateReported: "2024-11-29"
      },
      {
        type: "symptom",
        name: "flank pain",
        severity: "high",
        description: "Severe pain in right side radiating to back",
        dateReported: "2024-11-28"
      },
      {
        type: "symptom",
        name: "blood in urine",
        severity: "moderate",
        description: "Visible blood in urine",
        dateReported: "2024-11-29"
      }
    ]
  },
  {
    id: "patient-005",
    name: "Robert Brown",
    age: 55,
    gender: "Male",
    conditions: [
      {
        type: "disease",
        name: "hepatitis",
        severity: "high",
        description: "Hepatitis B infection",
        dateReported: "2024-11-20"
      },
      {
        type: "symptom",
        name: "jaundice",
        severity: "high",
        description: "Yellow discoloration of skin and eyes",
        dateReported: "2024-11-22"
      },
      {
        type: "symptom",
        name: "right upper quadrant pain",
        severity: "moderate",
        description: "Dull ache in upper right abdomen",
        dateReported: "2024-11-21"
      },
      {
        type: "test",
        name: "elevated liver enzymes",
        severity: "high",
        description: "Liver function tests show significantly elevated enzymes",
        dateReported: "2024-11-20"
      }
    ]
  },
  {
    id: "patient-006",
    name: "Linda Martinez",
    age: 34,
    gender: "Female",
    conditions: [
      {
        type: "symptom",
        name: "severe headache",
        severity: "high",
        description: "Sudden onset severe headache with visual disturbances",
        dateReported: "2024-11-30"
      },
      {
        type: "symptom",
        name: "dizziness",
        severity: "moderate",
        description: "Feeling dizzy and unsteady",
        dateReported: "2024-11-30"
      }
    ]
  },
  {
    id: "patient-007",
    name: "David Wilson",
    age: 48,
    gender: "Male",
    conditions: [
      {
        type: "disease",
        name: "pancreatitis",
        severity: "high",
        description: "Acute pancreatitis",
        dateReported: "2024-11-27"
      },
      {
        type: "symptom",
        name: "worsening abdominal pain",
        severity: "critical",
        description: "Intense upper abdominal pain radiating to back",
        dateReported: "2024-11-27"
      },
      {
        type: "symptom",
        name: "vomiting",
        severity: "moderate",
        description: "Persistent vomiting",
        dateReported: "2024-11-27"
      }
    ]
  },
  {
    id: "patient-008",
    name: "Jennifer Taylor",
    age: 26,
    gender: "Female",
    conditions: [
      {
        type: "disease",
        name: "asthma",
        severity: "moderate",
        description: "Chronic asthma with recent exacerbation",
        dateReported: "2024-11-15"
      },
      {
        type: "symptom",
        name: "wheezing",
        severity: "moderate",
        description: "Wheezing sounds when breathing",
        dateReported: "2024-11-28"
      },
      {
        type: "symptom",
        name: "shortness of breath",
        severity: "moderate",
        description: "Difficulty breathing, especially at night",
        dateReported: "2024-11-28"
      }
    ]
  }
];

// Helper function to get patient by ID
export const getPatientById = (id) => {
  return patients.find(patient => patient.id === id);
};

// Helper function to get all patient IDs
export const getAllPatientIds = () => {
  return patients.map(patient => patient.id);
};

// Helper function to get patient summary
export const getPatientSummary = (patient) => {
  if (!patient) return null;
  
  const conditionCount = patient.conditions.length;
  const highSeverityCount = patient.conditions.filter(c => 
    c.severity === "high" || c.severity === "critical"
  ).length;
  
  return {
    name: patient.name,
    age: patient.age,
    gender: patient.gender,
    totalConditions: conditionCount,
    criticalConditions: highSeverityCount
  };
};

// Default/empty patient template
export const emptyPatient = {
  id: "new-patient",
  name: "New Patient",
  age: 0,
  gender: "Unknown",
  conditions: []
};

