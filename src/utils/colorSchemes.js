// Color schemes and utilities for organ highlighting

// Severity-based color palette
export const severityColors = {
  low: "#90EE90",      // Light Green
  moderate: "#FFA500", // Orange
  high: "#FF4500",     // Red-Orange
  critical: "#DC143C"  // Crimson
};

// Condition type colors
export const conditionTypeColors = {
  symptom: "#FF6B6B",
  disease: "#DC143C",
  test: "#4169E1"
};

// System-specific colors
export const systemColors = {
  cardiovascular: "#DC143C",
  respiratory: "#4169E1",
  gastrointestinal: "#FF8C42",
  neurological: "#9370DB",
  renal: "#8B4513",
  hepatic: "#FFA500",
  musculoskeletal: "#A0522D"
};

// Convert hex to RGB
export const hexToRgb = (hex) => {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  return result ? {
    r: parseInt(result[1], 16),
    g: parseInt(result[2], 16),
    b: parseInt(result[3], 16)
  } : null;
};

// Convert RGB to hex
export const rgbToHex = (r, g, b) => {
  return "#" + [r, g, b].map(x => {
    const hex = Math.round(x).toString(16);
    return hex.length === 1 ? "0" + hex : hex;
  }).join("");
};

// Blend two colors
export const blendColors = (color1, color2, weight = 0.5) => {
  const rgb1 = hexToRgb(color1);
  const rgb2 = hexToRgb(color2);
  
  if (!rgb1 || !rgb2) return color1;
  
  const r = rgb1.r * (1 - weight) + rgb2.r * weight;
  const g = rgb1.g * (1 - weight) + rgb2.g * weight;
  const b = rgb1.b * (1 - weight) + rgb2.b * weight;
  
  return rgbToHex(r, g, b);
};

// Blend multiple colors (for multiple conditions on same organ)
export const blendMultipleColors = (colors) => {
  if (colors.length === 0) return "#CCCCCC";
  if (colors.length === 1) return colors[0];
  
  let result = colors[0];
  for (let i = 1; i < colors.length; i++) {
    result = blendColors(result, colors[i], 0.5);
  }
  return result;
};

// Adjust color brightness
export const adjustBrightness = (color, amount) => {
  const rgb = hexToRgb(color);
  if (!rgb) return color;
  
  const r = Math.max(0, Math.min(255, rgb.r + amount));
  const g = Math.max(0, Math.min(255, rgb.g + amount));
  const b = Math.max(0, Math.min(255, rgb.b + amount));
  
  return rgbToHex(r, g, b);
};

// Get color based on severity level
export const getColorBySeverity = (severity) => {
  return severityColors[severity] || severityColors.moderate;
};

// Get pulsing animation speed based on severity
export const getPulseSpeed = (severity) => {
  const speeds = {
    low: 3,
    moderate: 2,
    high: 1.5,
    critical: 1
  };
  return speeds[severity] || 2;
};

// Get opacity based on severity
export const getOpacityBySeverity = (severity) => {
  const opacities = {
    low: 0.6,
    moderate: 0.75,
    high: 0.85,
    critical: 0.95
  };
  return opacities[severity] || 0.75;
};

// Color accessibility - ensure good contrast
export const ensureContrast = (color, backgroundColor = "#FFFFFF") => {
  const rgb = hexToRgb(color);
  const bgRgb = hexToRgb(backgroundColor);
  
  if (!rgb || !bgRgb) return color;
  
  // Calculate relative luminance
  const luminance = (rgb) => {
    const [r, g, b] = [rgb.r, rgb.g, rgb.b].map(val => {
      val /= 255;
      return val <= 0.03928 ? val / 12.92 : Math.pow((val + 0.055) / 1.055, 2.4);
    });
    return 0.2126 * r + 0.7152 * g + 0.0722 * b;
  };
  
  const l1 = luminance(rgb);
  const l2 = luminance(bgRgb);
  const contrast = (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
  
  // If contrast is too low, darken or lighten
  if (contrast < 4.5) {
    return l1 > l2 ? adjustBrightness(color, -50) : adjustBrightness(color, 50);
  }
  
  return color;
};

// Get gradient colors for visualization
export const getGradientColors = (baseColor, steps = 5) => {
  const colors = [];
  for (let i = 0; i < steps; i++) {
    const amount = (i - Math.floor(steps / 2)) * 30;
    colors.push(adjustBrightness(baseColor, amount));
  }
  return colors;
};

export default {
  severityColors,
  conditionTypeColors,
  systemColors,
  hexToRgb,
  rgbToHex,
  blendColors,
  blendMultipleColors,
  adjustBrightness,
  getColorBySeverity,
  getPulseSpeed,
  getOpacityBySeverity,
  ensureContrast,
  getGradientColors
};

