// Organ highlighting logic for patient conditions
import { getAffectedOrgans, SEVERITY_LEVELS } from '../data/symptomMapping.js';
import { blendMultipleColors, getColorBySeverity } from './colorSchemes.js';

/**
 * Analyzes patient conditions and determines which organs should be highlighted
 * @param {Object} patient - Patient object with conditions
 * @returns {Object} - Map of organ names to their highlight properties
 */
export const getOrganHighlights = (patient) => {
  if (!patient || !patient.conditions || patient.conditions.length === 0) {
    return {};
  }

  const organHighlights = {};

  // Process each condition
  patient.conditions.forEach(condition => {
    const conditionName = condition.name.toLowerCase();
    const mapping = getAffectedOrgans(conditionName);

    if (!mapping) {
      console.warn(`No organ mapping found for condition: ${condition.name}`);
      return;
    }

    // For each affected organ
    mapping.affectedOrgans.forEach(organ => {
      if (!organHighlights[organ]) {
        organHighlights[organ] = {
          conditions: [],
          colors: [],
          maxSeverity: 0,
          severityLevel: 'low'
        };
      }

      // Add this condition to the organ's list
      organHighlights[organ].conditions.push({
        name: condition.name,
        type: condition.type || 'symptom',
        severity: condition.severity || mapping.severity,
        description: condition.description,
        color: mapping.color
      });

      // Track colors for blending
      organHighlights[organ].colors.push(mapping.color);

      // Update maximum severity
      const severityScore = SEVERITY_LEVELS[condition.severity] || SEVERITY_LEVELS[mapping.severity] || 1;
      if (severityScore > organHighlights[organ].maxSeverity) {
        organHighlights[organ].maxSeverity = severityScore;
        organHighlights[organ].severityLevel = condition.severity || mapping.severity;
      }
    });
  });

  // Calculate final color for each organ (blend if multiple conditions)
  Object.keys(organHighlights).forEach(organ => {
    const highlight = organHighlights[organ];
    highlight.finalColor = blendMultipleColors(highlight.colors);
    highlight.conditionCount = highlight.conditions.length;
  });

  return organHighlights;
};

/**
 * Get a list of all affected organs for a patient
 * @param {Object} patient - Patient object
 * @returns {Array} - Array of organ names
 */
export const getAffectedOrgansList = (patient) => {
  const highlights = getOrganHighlights(patient);
  return Object.keys(highlights);
};

/**
 * Check if a specific organ is affected for a patient
 * @param {Object} patient - Patient object
 * @param {String} organName - Name of the organ
 * @returns {Boolean}
 */
export const isOrganAffected = (patient, organName) => {
  const highlights = getOrganHighlights(patient);
  return organName in highlights;
};

/**
 * Get highlight properties for a specific organ
 * @param {Object} patient - Patient object
 * @param {String} organName - Name of the organ
 * @returns {Object|null} - Highlight properties or null if not affected
 */
export const getOrganHighlightDetails = (patient, organName) => {
  const highlights = getOrganHighlights(patient);
  return highlights[organName] || null;
};

/**
 * Get summary statistics for patient's affected organs
 * @param {Object} patient - Patient object
 * @returns {Object} - Statistics object
 */
export const getHighlightStatistics = (patient) => {
  const highlights = getOrganHighlights(patient);
  const organs = Object.keys(highlights);

  let totalConditions = 0;
  let criticalOrgans = 0;
  let highSeverityOrgans = 0;

  organs.forEach(organ => {
    const highlight = highlights[organ];
    totalConditions += highlight.conditionCount;

    if (highlight.severityLevel === 'critical') {
      criticalOrgans++;
    } else if (highlight.severityLevel === 'high') {
      highSeverityOrgans++;
    }
  });

  return {
    affectedOrgansCount: organs.length,
    totalConditions,
    criticalOrgans,
    highSeverityOrgans,
    affectedOrgans: organs
  };
};

/**
 * Sort organs by severity (most severe first)
 * @param {Object} organHighlights - Organ highlights map
 * @returns {Array} - Sorted array of [organName, highlightData] pairs
 */
export const sortOrgansBySeverity = (organHighlights) => {
  return Object.entries(organHighlights).sort((a, b) => {
    return b[1].maxSeverity - a[1].maxSeverity;
  });
};

/**
 * Get color for an organ based on patient conditions
 * @param {Object} patient - Patient object
 * @param {String} organName - Name of the organ
 * @param {String} defaultColor - Default color if organ not affected
 * @returns {String} - Hex color code
 */
export const getOrganColor = (patient, organName, defaultColor) => {
  const highlights = getOrganHighlights(patient);
  
  if (organName in highlights) {
    return highlights[organName].finalColor;
  }
  
  return defaultColor;
};

/**
 * Get animation properties based on severity
 * @param {String} severity - Severity level
 * @returns {Object} - Animation properties
 */
export const getAnimationProperties = (severity) => {
  const properties = {
    low: { speed: 3, intensity: 0.1, enabled: false },
    moderate: { speed: 2, intensity: 0.15, enabled: true },
    high: { speed: 1.5, intensity: 0.25, enabled: true },
    critical: { speed: 1, intensity: 0.35, enabled: true }
  };
  
  return properties[severity] || properties.moderate;
};

/**
 * Generate tooltip text for an organ
 * @param {Object} patient - Patient object
 * @param {String} organName - Name of the organ
 * @returns {String} - Tooltip text
 */
export const generateOrganTooltip = (patient, organName) => {
  const highlight = getOrganHighlightDetails(patient, organName);
  
  if (!highlight) {
    return `${organName} - No conditions`;
  }
  
  let tooltip = `${organName.toUpperCase()}\n`;
  tooltip += `Severity: ${highlight.severityLevel}\n`;
  tooltip += `Conditions (${highlight.conditionCount}):\n`;
  
  highlight.conditions.forEach((condition, index) => {
    tooltip += `${index + 1}. ${condition.name} (${condition.type})\n`;
  });
  
  return tooltip;
};

export default {
  getOrganHighlights,
  getAffectedOrgansList,
  isOrganAffected,
  getOrganHighlightDetails,
  getHighlightStatistics,
  sortOrgansBySeverity,
  getOrganColor,
  getAnimationProperties,
  generateOrganTooltip
};

