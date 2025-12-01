// 3D positions and properties for each organ in the body model
// Positions are relative to the center of the body (0, 0, 0)
// Y-axis: vertical (positive = up), X-axis: horizontal, Z-axis: depth

export const organData = {
  brain: {
    position: [0, 3.5, 0],
    scale: [0.8, 0.6, 0.8],
    type: "sphere",
    defaultColor: "#FFB6C1",
    label: "Brain"
  },
  
  heart: {
    position: [-0.2, 1.5, 0.3],
    scale: [0.5, 0.6, 0.5],
    type: "heart",
    defaultColor: "#FF6B9D",
    label: "Heart"
  },
  
  lungs: {
    position: [0, 1.8, 0],
    scale: [1.5, 1, 0.6],
    type: "lungs",
    defaultColor: "#FFB3BA",
    label: "Lungs"
  },
  
  left_lung: {
    position: [-0.6, 1.8, 0.2],
    scale: [0.6, 1, 0.5],
    type: "sphere",
    defaultColor: "#FFB3BA",
    label: "Left Lung"
  },
  
  right_lung: {
    position: [0.6, 1.8, 0.2],
    scale: [0.6, 1, 0.5],
    type: "sphere",
    defaultColor: "#FFB3BA",
    label: "Right Lung"
  },
  
  liver: {
    position: [0.5, 0.5, 0.2],
    scale: [0.9, 0.6, 0.5],
    type: "box",
    defaultColor: "#A0522D",
    label: "Liver"
  },
  
  stomach: {
    position: [-0.3, 0.3, 0.3],
    scale: [0.5, 0.6, 0.4],
    type: "sphere",
    defaultColor: "#FFD4A3",
    label: "Stomach"
  },
  
  intestines: {
    position: [0, -0.5, 0.2],
    scale: [1, 0.8, 0.6],
    type: "coil",
    defaultColor: "#FFABAB",
    label: "Intestines"
  },
  
  small_intestine: {
    position: [0.2, -0.3, 0.2],
    scale: [0.6, 0.5, 0.4],
    type: "sphere",
    defaultColor: "#FFABAB",
    label: "Small Intestine"
  },
  
  large_intestine: {
    position: [-0.2, -0.7, 0.2],
    scale: [0.7, 0.4, 0.5],
    type: "sphere",
    defaultColor: "#FF9999",
    label: "Large Intestine"
  },
  
  colon: {
    position: [-0.3, -0.9, 0.2],
    scale: [0.6, 0.3, 0.4],
    type: "sphere",
    defaultColor: "#FF8888",
    label: "Colon"
  },
  
  kidneys: {
    position: [0, -0.2, -0.3],
    scale: [1.2, 0.4, 0.3],
    type: "kidneys",
    defaultColor: "#8B4513",
    label: "Kidneys"
  },
  
  left_kidney: {
    position: [-0.6, -0.2, -0.3],
    scale: [0.3, 0.5, 0.25],
    type: "sphere",
    defaultColor: "#8B4513",
    label: "Left Kidney"
  },
  
  right_kidney: {
    position: [0.6, -0.2, -0.3],
    scale: [0.3, 0.5, 0.25],
    type: "sphere",
    defaultColor: "#8B4513",
    label: "Right Kidney"
  },
  
  bladder: {
    position: [0, -1.5, 0.1],
    scale: [0.4, 0.4, 0.4],
    type: "sphere",
    defaultColor: "#DDA15E",
    label: "Bladder"
  },
  
  pancreas: {
    position: [-0.1, 0.2, -0.1],
    scale: [0.6, 0.2, 0.3],
    type: "box",
    defaultColor: "#D4A574",
    label: "Pancreas"
  },
  
  gallbladder: {
    position: [0.7, 0.3, 0.3],
    scale: [0.15, 0.2, 0.15],
    type: "sphere",
    defaultColor: "#90EE90",
    label: "Gallbladder"
  },
  
  spleen: {
    position: [-0.8, 0.5, 0.1],
    scale: [0.3, 0.4, 0.25],
    type: "sphere",
    defaultColor: "#8B008B",
    label: "Spleen"
  },
  
  appendix: {
    position: [0.4, -1, 0.3],
    scale: [0.1, 0.25, 0.1],
    type: "cylinder",
    defaultColor: "#FFB6B9",
    label: "Appendix"
  },
  
  esophagus: {
    position: [0, 2.2, 0],
    scale: [0.15, 0.8, 0.15],
    type: "cylinder",
    defaultColor: "#FFC4C4",
    label: "Esophagus"
  },
  
  trachea: {
    position: [0, 2.5, 0.2],
    scale: [0.15, 0.6, 0.15],
    type: "cylinder",
    defaultColor: "#B0E0E6",
    label: "Trachea"
  },
  
  bronchi: {
    position: [0, 1.5, 0.3],
    scale: [0.8, 0.3, 0.2],
    type: "box",
    defaultColor: "#ADD8E6",
    label: "Bronchi"
  },
  
  throat: {
    position: [0, 3, 0.3],
    scale: [0.2, 0.3, 0.2],
    type: "cylinder",
    defaultColor: "#FFD4D4",
    label: "Throat"
  },
  
  spine: {
    position: [0, 0.5, -0.5],
    scale: [0.2, 3.5, 0.2],
    type: "cylinder",
    defaultColor: "#F5DEB3",
    label: "Spine"
  },
  
  joints: {
    position: [0, 0, 0],
    scale: [1, 1, 1],
    type: "skeleton",
    defaultColor: "#F5F5DC",
    label: "Joints"
  },
  
  ureters: {
    position: [0, -0.8, -0.2],
    scale: [0.8, 0.6, 0.1],
    type: "tubes",
    defaultColor: "#DAA520",
    label: "Ureters"
  },
  
  urethra: {
    position: [0, -1.8, 0.1],
    scale: [0.1, 0.3, 0.1],
    type: "cylinder",
    defaultColor: "#D2691E",
    label: "Urethra"
  },
  
  inner_ear: {
    position: [0, 3.3, 0],
    scale: [1, 0.4, 0.6],
    type: "ears",
    defaultColor: "#FFDAB9",
    label: "Inner Ear"
  }
};

// Helper function to get organ data
export const getOrganData = (organName) => {
  return organData[organName] || null;
};

// Helper function to get all organ names
export const getAllOrganNames = () => {
  return Object.keys(organData);
};

// Body frame dimensions for reference
export const bodyFrame = {
  height: 5,
  width: 2,
  depth: 1
};

