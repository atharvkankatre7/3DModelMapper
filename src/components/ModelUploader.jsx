import React, { useRef } from 'react';

/**
 * Model Uploader Component
 * Allows users to upload custom 3D models (GLB/GLTF format)
 */
const ModelUploader = ({ onModelUpload, currentModel }) => {
  const fileInputRef = useRef(null);

  const handleFileSelect = (event) => {
    const file = event.target.files[0];
    if (!file) return;

    // Validate file type
    const validTypes = ['.glb', '.gltf'];
    const fileExtension = file.name.toLowerCase().substring(file.name.lastIndexOf('.'));
    
    if (!validTypes.includes(fileExtension)) {
      alert('Please upload a GLB or GLTF file. These are standard 3D model formats.');
      return;
    }

    // Create object URL for the uploaded file
    const modelUrl = URL.createObjectURL(file);
    
    onModelUpload({
      url: modelUrl,
      name: file.name,
      size: (file.size / 1024 / 1024).toFixed(2) + ' MB',
      type: fileExtension.toUpperCase().replace('.', '')
    });
  };

  const handleDragOver = (event) => {
    event.preventDefault();
    event.stopPropagation();
  };

  const handleDrop = (event) => {
    event.preventDefault();
    event.stopPropagation();
    
    const file = event.dataTransfer.files[0];
    if (file) {
      // Trigger the same validation and upload logic
      const dataTransfer = new DataTransfer();
      dataTransfer.items.add(file);
      fileInputRef.current.files = dataTransfer.files;
      handleFileSelect({ target: { files: [file] } });
    }
  };

  const handleClearModel = () => {
    if (currentModel?.url) {
      URL.revokeObjectURL(currentModel.url);
    }
    onModelUpload(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  return (
    <div style={styles.container}>
      <h4 style={styles.title}>🎨 Custom 3D Model</h4>
      
      {/* Upload Area */}
      <div
        style={styles.dropZone}
        onDragOver={handleDragOver}
        onDrop={handleDrop}
        onClick={() => fileInputRef.current?.click()}
      >
        <input
          ref={fileInputRef}
          type="file"
          accept=".glb,.gltf"
          onChange={handleFileSelect}
          style={styles.hiddenInput}
        />
        
        {currentModel ? (
          <div style={styles.uploadedInfo}>
            <span style={styles.successIcon}>✅</span>
            <div style={styles.modelInfo}>
              <div style={styles.modelName}>{currentModel.name}</div>
              <div style={styles.modelMeta}>
                {currentModel.type} • {currentModel.size}
              </div>
            </div>
          </div>
        ) : (
          <div style={styles.uploadPrompt}>
            <span style={styles.uploadIcon}>📁</span>
            <div style={styles.uploadText}>
              <strong>Click or drag to upload</strong>
              <span style={styles.uploadHint}>GLB or GLTF files (3D models)</span>
            </div>
          </div>
        )}
      </div>

      {/* Action Buttons */}
      <div style={styles.actions}>
        {currentModel && (
          <button style={styles.clearButton} onClick={handleClearModel}>
            ✕ Remove Model
          </button>
        )}
        <button 
          style={styles.helpButton}
          onClick={() => window.open('https://sketchfab.com/search?q=human+body&type=models', '_blank')}
        >
          🔍 Find Models
        </button>
      </div>

      {/* Help Text */}
      <div style={styles.helpText}>
        <strong>Tip:</strong> Download free 3D body models from{' '}
        <a href="https://sketchfab.com/search?q=human+anatomy&type=models" target="_blank" rel="noopener noreferrer" style={styles.link}>
          Sketchfab
        </a>{' '}
        or{' '}
        <a href="https://www.turbosquid.com/Search/3D-Models/free/human+body" target="_blank" rel="noopener noreferrer" style={styles.link}>
          TurboSquid
        </a>
        {' '}(choose GLB/GLTF format)
      </div>
    </div>
  );
};

const styles = {
  container: {
    padding: '15px',
    background: 'white',
    borderRadius: '12px',
    boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
    marginBottom: '20px'
  },
  title: {
    margin: '0 0 15px 0',
    fontSize: '16px',
    color: '#333',
    display: 'flex',
    alignItems: 'center',
    gap: '8px'
  },
  dropZone: {
    border: '2px dashed #667eea',
    borderRadius: '10px',
    padding: '20px',
    textAlign: 'center',
    cursor: 'pointer',
    transition: 'all 0.3s ease',
    background: '#f8f9ff',
    marginBottom: '12px'
  },
  hiddenInput: {
    display: 'none'
  },
  uploadPrompt: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: '10px'
  },
  uploadIcon: {
    fontSize: '32px'
  },
  uploadText: {
    display: 'flex',
    flexDirection: 'column',
    gap: '4px'
  },
  uploadHint: {
    fontSize: '12px',
    color: '#666'
  },
  uploadedInfo: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    justifyContent: 'center'
  },
  successIcon: {
    fontSize: '24px'
  },
  modelInfo: {
    textAlign: 'left'
  },
  modelName: {
    fontWeight: 'bold',
    fontSize: '14px',
    color: '#333',
    maxWidth: '200px',
    overflow: 'hidden',
    textOverflow: 'ellipsis',
    whiteSpace: 'nowrap'
  },
  modelMeta: {
    fontSize: '12px',
    color: '#666'
  },
  actions: {
    display: 'flex',
    gap: '10px',
    marginBottom: '12px'
  },
  clearButton: {
    flex: 1,
    padding: '8px 12px',
    border: '1px solid #ff6b6b',
    borderRadius: '6px',
    background: 'white',
    color: '#ff6b6b',
    cursor: 'pointer',
    fontSize: '12px',
    fontWeight: 'bold',
    transition: 'all 0.2s ease'
  },
  helpButton: {
    flex: 1,
    padding: '8px 12px',
    border: '1px solid #667eea',
    borderRadius: '6px',
    background: 'white',
    color: '#667eea',
    cursor: 'pointer',
    fontSize: '12px',
    fontWeight: 'bold',
    transition: 'all 0.2s ease'
  },
  helpText: {
    fontSize: '11px',
    color: '#888',
    lineHeight: '1.5'
  },
  link: {
    color: '#667eea',
    textDecoration: 'none'
  }
};

export default ModelUploader;

