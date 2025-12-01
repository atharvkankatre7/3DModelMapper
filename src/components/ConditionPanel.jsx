import React, { useState } from 'react';
import { getHighlightStatistics, sortOrgansBySeverity, getOrganHighlights } from '../utils/organHighlighter';

/**
 * Condition Panel Component
 * Displays patient conditions, affected organs, and detailed information
 */
const ConditionPanel = ({ patient, selectedOrgan }) => {
  const [expandedCondition, setExpandedCondition] = useState(null);

  if (!patient) {
    return (
      <div style={styles.container}>
        <div style={styles.emptyState}>
          <div style={styles.emptyIcon}>🏥</div>
          <h3>No Patient Selected</h3>
          <p>Please select a patient to view their medical conditions and 3D body visualization.</p>
        </div>
      </div>
    );
  }

  const stats = getHighlightStatistics(patient);
  const organHighlights = getOrganHighlights(patient);
  const sortedOrgans = sortOrgansBySeverity(organHighlights);

  const getSeverityBadgeColor = (severity) => {
    const colors = {
      low: '#90EE90',
      moderate: '#FFA500',
      high: '#FF6347',
      critical: '#DC143C'
    };
    return colors[severity] || '#999';
  };

  const getConditionTypeIcon = (type) => {
    const icons = {
      symptom: '🤒',
      disease: '🦠',
      test: '🔬'
    };
    return icons[type] || '📋';
  };

  return (
    <div style={styles.container}>
      {/* Statistics Summary */}
      <div style={styles.statsSection}>
        <h3 style={styles.sectionTitle}>Overview</h3>
        <div style={styles.statsGrid}>
          <div style={styles.statCard}>
            <div style={styles.statNumber}>{stats.affectedOrgansCount}</div>
            <div style={styles.statLabel}>Affected Organs</div>
          </div>
          <div style={styles.statCard}>
            <div style={styles.statNumber}>{stats.totalConditions}</div>
            <div style={styles.statLabel}>Total Conditions</div>
          </div>
          <div style={styles.statCard}>
            <div style={styles.statNumber}>{stats.criticalOrgans}</div>
            <div style={styles.statLabel}>Critical</div>
          </div>
        </div>
      </div>

      {/* Affected Organs */}
      {sortedOrgans.length > 0 && (
        <div style={styles.section}>
          <h3 style={styles.sectionTitle}>Affected Organs</h3>
          {sortedOrgans.map(([organName, highlight]) => (
            <div
              key={organName}
              style={{
                ...styles.organCard,
                ...(selectedOrgan === organName ? styles.organCardSelected : {})
              }}
            >
              <div style={styles.organHeader}>
                <span style={styles.organName}>
                  {organName.replace(/_/g, ' ').toUpperCase()}
                </span>
                <span
                  style={{
                    ...styles.severityBadge,
                    backgroundColor: getSeverityBadgeColor(highlight.severityLevel)
                  }}
                >
                  {highlight.severityLevel}
                </span>
              </div>
              <div style={styles.organConditions}>
                {highlight.conditions.map((condition, idx) => (
                  <div key={idx} style={styles.conditionTag}>
                    {getConditionTypeIcon(condition.type)} {condition.name}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* All Conditions Detailed List */}
      <div style={styles.section}>
        <h3 style={styles.sectionTitle}>All Conditions ({patient.conditions.length})</h3>
        {patient.conditions.map((condition, index) => (
          <div key={index} style={styles.conditionCard}>
            <div
              style={styles.conditionHeader}
              onClick={() => setExpandedCondition(expandedCondition === index ? null : index)}
            >
              <div style={styles.conditionTitle}>
                <span style={styles.conditionIcon}>
                  {getConditionTypeIcon(condition.type)}
                </span>
                <span style={styles.conditionName}>{condition.name}</span>
              </div>
              <span
                style={{
                  ...styles.severityBadge,
                  backgroundColor: getSeverityBadgeColor(condition.severity)
                }}
              >
                {condition.severity}
              </span>
            </div>
            {expandedCondition === index && (
              <div style={styles.conditionDetails}>
                <p style={styles.conditionDescription}>{condition.description}</p>
                <div style={styles.conditionMeta}>
                  <span>Type: {condition.type}</span>
                  {condition.dateReported && (
                    <>
                      <span style={styles.separator}>•</span>
                      <span>Reported: {new Date(condition.dateReported).toLocaleDateString()}</span>
                    </>
                  )}
                </div>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Legend */}
      <div style={styles.legend}>
        <h4 style={styles.legendTitle}>Severity Levels</h4>
        <div style={styles.legendGrid}>
          {['low', 'moderate', 'high', 'critical'].map(level => (
            <div key={level} style={styles.legendItem}>
              <div
                style={{
                  ...styles.legendColor,
                  backgroundColor: getSeverityBadgeColor(level)
                }}
              />
              <span style={styles.legendLabel}>{level}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

const styles = {
  container: {
    background: 'transparent'
  },
  emptyState: {
    textAlign: 'center',
    padding: '60px 20px',
    color: '#666'
  },
  emptyIcon: {
    fontSize: '64px',
    marginBottom: '20px'
  },
  statsSection: {
    marginBottom: '25px'
  },
  sectionTitle: {
    fontSize: '18px',
    fontWeight: 'bold',
    marginBottom: '15px',
    color: '#333',
    textTransform: 'uppercase',
    letterSpacing: '1px'
  },
  statsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(3, 1fr)',
    gap: '15px'
  },
  statCard: {
    background: 'white',
    padding: '20px',
    borderRadius: '12px',
    textAlign: 'center',
    boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
    transition: 'transform 0.2s ease',
    cursor: 'default'
  },
  statNumber: {
    fontSize: '32px',
    fontWeight: 'bold',
    color: '#667eea',
    marginBottom: '5px'
  },
  statLabel: {
    fontSize: '12px',
    color: '#666',
    textTransform: 'uppercase',
    letterSpacing: '0.5px'
  },
  section: {
    marginBottom: '25px'
  },
  organCard: {
    background: 'white',
    padding: '15px',
    borderRadius: '10px',
    marginBottom: '10px',
    boxShadow: '0 2px 6px rgba(0,0,0,0.1)',
    transition: 'all 0.3s ease',
    cursor: 'pointer',
    border: '2px solid transparent'
  },
  organCardSelected: {
    borderColor: '#667eea',
    boxShadow: '0 4px 12px rgba(102, 126, 234, 0.3)'
  },
  organHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '10px'
  },
  organName: {
    fontWeight: 'bold',
    fontSize: '14px',
    color: '#333'
  },
  organConditions: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '8px'
  },
  conditionTag: {
    fontSize: '11px',
    padding: '4px 10px',
    background: '#f0f0f0',
    borderRadius: '12px',
    color: '#666'
  },
  severityBadge: {
    padding: '4px 12px',
    borderRadius: '12px',
    fontSize: '11px',
    fontWeight: 'bold',
    color: 'white',
    textTransform: 'uppercase',
    letterSpacing: '0.5px'
  },
  conditionCard: {
    background: 'white',
    borderRadius: '10px',
    marginBottom: '10px',
    overflow: 'hidden',
    boxShadow: '0 2px 6px rgba(0,0,0,0.1)',
    transition: 'all 0.3s ease'
  },
  conditionHeader: {
    padding: '15px',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    cursor: 'pointer',
    transition: 'background 0.2s ease'
  },
  conditionTitle: {
    display: 'flex',
    alignItems: 'center',
    gap: '10px'
  },
  conditionIcon: {
    fontSize: '20px'
  },
  conditionName: {
    fontWeight: 'bold',
    color: '#333',
    textTransform: 'capitalize'
  },
  conditionDetails: {
    padding: '0 15px 15px 15px',
    borderTop: '1px solid #f0f0f0'
  },
  conditionDescription: {
    margin: '15px 0',
    color: '#666',
    lineHeight: '1.6'
  },
  conditionMeta: {
    fontSize: '12px',
    color: '#999'
  },
  separator: {
    margin: '0 8px',
    opacity: 0.5
  },
  legend: {
    background: 'white',
    padding: '15px',
    borderRadius: '10px',
    boxShadow: '0 2px 6px rgba(0,0,0,0.1)',
    marginTop: '25px'
  },
  legendTitle: {
    fontSize: '14px',
    fontWeight: 'bold',
    marginBottom: '10px',
    color: '#333'
  },
  legendGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(2, 1fr)',
    gap: '10px'
  },
  legendItem: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px'
  },
  legendColor: {
    width: '20px',
    height: '20px',
    borderRadius: '4px'
  },
  legendLabel: {
    fontSize: '12px',
    color: '#666',
    textTransform: 'capitalize'
  }
};

export default ConditionPanel;

