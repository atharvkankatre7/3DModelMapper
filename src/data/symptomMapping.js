// Comprehensive mapping of symptoms, tests, and diseases to affected organs
// Each entry maps a medical condition to one or more organs with severity and color coding

export const symptomMapping = {
  // Gastrointestinal Symptoms
  "abdominal pain": {
    affectedOrgans: ["stomach", "intestines", "liver"],
    color: "#FF6B6B",
    severity: "moderate",
    description: "General abdominal discomfort"
  },
  "sharp abdominal pain": {
    affectedOrgans: ["stomach", "intestines", "appendix"],
    color: "#FF3333",
    severity: "high",
    description: "Acute sharp pain in abdomen"
  },
  "worsening abdominal pain": {
    affectedOrgans: ["stomach", "intestines", "pancreas", "appendix"],
    color: "#CC0000",
    severity: "critical",
    description: "Progressive abdominal pain requiring attention"
  },
  "nausea": {
    affectedOrgans: ["stomach"],
    color: "#FFA07A",
    severity: "low",
    description: "Feeling of sickness"
  },
  "vomiting": {
    affectedOrgans: ["stomach", "esophagus"],
    color: "#FF8C42",
    severity: "moderate",
    description: "Expulsion of stomach contents"
  },
  "diarrhea": {
    affectedOrgans: ["intestines", "colon"],
    color: "#FF9966",
    severity: "moderate",
    description: "Loose or watery stools"
  },
  "constipation": {
    affectedOrgans: ["intestines", "colon"],
    color: "#CC8844",
    severity: "low",
    description: "Difficulty passing stools"
  },

  // Cardiovascular Symptoms
  "chest pain": {
    affectedOrgans: ["heart", "lungs"],
    color: "#DC143C",
    severity: "high",
    description: "Pain in chest area"
  },
  "palpitations": {
    affectedOrgans: ["heart"],
    color: "#E74C3C",
    severity: "moderate",
    description: "Irregular heartbeat sensation"
  },
  "shortness of breath": {
    affectedOrgans: ["lungs", "heart"],
    color: "#5DADE2",
    severity: "high",
    description: "Difficulty breathing"
  },

  // Respiratory Symptoms
  "cough": {
    affectedOrgans: ["lungs", "throat"],
    color: "#87CEEB",
    severity: "low",
    description: "Expulsion of air from lungs"
  },
  "wheezing": {
    affectedOrgans: ["lungs", "bronchi"],
    color: "#4682B4",
    severity: "moderate",
    description: "Whistling sound while breathing"
  },
  "difficulty breathing": {
    affectedOrgans: ["lungs", "trachea", "bronchi"],
    color: "#2E86AB",
    severity: "high",
    description: "Labored or impaired breathing"
  },

  // Neurological Symptoms
  "headache": {
    affectedOrgans: ["brain"],
    color: "#9370DB",
    severity: "low",
    description: "Pain in head region"
  },
  "severe headache": {
    affectedOrgans: ["brain"],
    color: "#6A0DAD",
    severity: "high",
    description: "Intense head pain"
  },
  "dizziness": {
    affectedOrgans: ["brain", "inner_ear"],
    color: "#BA55D3",
    severity: "moderate",
    description: "Sensation of spinning or imbalance"
  },
  "confusion": {
    affectedOrgans: ["brain"],
    color: "#8B008B",
    severity: "high",
    description: "Altered mental state"
  },

  // Renal/Urinary Symptoms
  "flank pain": {
    affectedOrgans: ["kidneys"],
    color: "#CD853F",
    severity: "moderate",
    description: "Pain in side or back"
  },
  "painful urination": {
    affectedOrgans: ["bladder", "kidneys", "urethra"],
    color: "#D2691E",
    severity: "moderate",
    description: "Burning sensation during urination"
  },
  "blood in urine": {
    affectedOrgans: ["kidneys", "bladder"],
    color: "#B22222",
    severity: "high",
    description: "Hematuria"
  },

  // Hepatic Symptoms
  "jaundice": {
    affectedOrgans: ["liver", "gallbladder"],
    color: "#FFD700",
    severity: "high",
    description: "Yellowing of skin and eyes"
  },
  "right upper quadrant pain": {
    affectedOrgans: ["liver", "gallbladder"],
    color: "#FF8C00",
    severity: "moderate",
    description: "Pain in upper right abdomen"
  },

  // Musculoskeletal Symptoms
  "joint pain": {
    affectedOrgans: ["joints"],
    color: "#A0522D",
    severity: "moderate",
    description: "Pain in joints"
  },
  "back pain": {
    affectedOrgans: ["spine"],
    color: "#8B4513",
    severity: "moderate",
    description: "Pain in back region"
  },

  // Diseases
  "appendicitis": {
    affectedOrgans: ["appendix", "intestines"],
    color: "#FF0000",
    severity: "critical",
    description: "Inflammation of appendix"
  },
  "pneumonia": {
    affectedOrgans: ["lungs"],
    color: "#4169E1",
    severity: "high",
    description: "Lung infection"
  },
  "hepatitis": {
    affectedOrgans: ["liver"],
    color: "#FFA500",
    severity: "high",
    description: "Liver inflammation"
  },
  "kidney stones": {
    affectedOrgans: ["kidneys", "ureters"],
    color: "#A0522D",
    severity: "high",
    description: "Mineral deposits in kidneys"
  },
  "gastritis": {
    affectedOrgans: ["stomach"],
    color: "#FF7F50",
    severity: "moderate",
    description: "Stomach lining inflammation"
  },
  "pancreatitis": {
    affectedOrgans: ["pancreas"],
    color: "#DC143C",
    severity: "high",
    description: "Pancreas inflammation"
  },
  "heart attack": {
    affectedOrgans: ["heart"],
    color: "#8B0000",
    severity: "critical",
    description: "Myocardial infarction"
  },
  "stroke": {
    affectedOrgans: ["brain"],
    color: "#800080",
    severity: "critical",
    description: "Cerebrovascular accident"
  },
  "asthma": {
    affectedOrgans: ["lungs", "bronchi"],
    color: "#6495ED",
    severity: "moderate",
    description: "Chronic respiratory condition"
  },
  "covid-19": {
    affectedOrgans: ["lungs", "heart", "brain"],
    color: "#FF4500",
    severity: "high",
    description: "Coronavirus infection"
  },

  // Tests/Abnormal Results
  "elevated liver enzymes": {
    affectedOrgans: ["liver"],
    color: "#FF8C00",
    severity: "moderate",
    description: "Abnormal liver function test"
  },
  "abnormal ecg": {
    affectedOrgans: ["heart"],
    color: "#CD5C5C",
    severity: "moderate",
    description: "Irregular heart rhythm"
  },
  "elevated creatinine": {
    affectedOrgans: ["kidneys"],
    color: "#BC8F8F",
    severity: "moderate",
    description: "Kidney function impairment"
  },
  "abnormal chest x-ray": {
    affectedOrgans: ["lungs", "heart"],
    color: "#778899",
    severity: "moderate",
    description: "Chest imaging abnormality"
  }
};

// Helper function to get affected organs for a condition
export const getAffectedOrgans = (condition) => {
  const normalizedCondition = condition.toLowerCase().trim();
  return symptomMapping[normalizedCondition] || null;
};

// Helper function to get all conditions affecting a specific organ
export const getConditionsForOrgan = (organ) => {
  const conditions = [];
  Object.entries(symptomMapping).forEach(([condition, data]) => {
    if (data.affectedOrgans.includes(organ)) {
      conditions.push({
        condition,
        ...data
      });
    }
  });
  return conditions;
};

// Severity levels
export const SEVERITY_LEVELS = {
  low: 1,
  moderate: 2,
  high: 3,
  critical: 4
};

// Get severity score
export const getSeverityScore = (severity) => {
  return SEVERITY_LEVELS[severity] || 1;
};

