import { useState } from 'react';
import { useMaterialStore } from '../../data/materialStore';

type TabType = 'pdf' | 'texto' | 'link';

const MAX_FILE_SIZE = 10 * 1024 * 1024; // 10MB

export function UploadForm() {
  const [activeTab, setActiveTab] = useState<TabType>('pdf');
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [url, setUrl] = useState('');
  const [fileName, setFileName] = useState('');
  const [unit, setUnit] = useState('');
  const [fileError, setFileError] = useState('');
  const { addMaterial } = useMaterialStore();

  function handleSubmit() {
    if (!title) return;
    
    const materialData = {
      title,
      type: activeTab,
      materia: 'Algorítmica y Programación II',
      unit: unit || undefined,
      ...(activeTab === 'pdf' && { fileName }),
      ...(activeTab === 'texto' && { content }),
      ...(activeTab === 'link' && { url }),
    };
    
    addMaterial(materialData);
    // Reset form
    setTitle('');
    setContent('');
    setUrl('');
    setFileName('');
    setUnit('');
    setFileError('');
  }

  function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > MAX_FILE_SIZE) {
        setFileError('El archivo excede el límite de 10 MB');
        setFileName('');
      } else {
        setFileError('');
        setFileName(file.name);
      }
    }
  }

  return (
    <div className="upload-form">
      <div className="upload-tabs">
        <button 
          className={`upload-tab ${activeTab === 'pdf' ? 'active' : ''}`}
          onClick={() => setActiveTab('pdf')}
        >
          PDF
        </button>
        <button 
          className={`upload-tab ${activeTab === 'texto' ? 'active' : ''}`}
          onClick={() => setActiveTab('texto')}
        >
          Texto
        </button>
        <button 
          className={`upload-tab ${activeTab === 'link' ? 'active' : ''}`}
          onClick={() => setActiveTab('link')}
        >
          Link
        </button>
      </div>
      
      <input 
        type="text" 
        className="upload-input"
        placeholder="Título del material" 
        value={title} 
        onChange={e => setTitle(e.target.value)} 
      />
      
      {activeTab === 'pdf' && (
        <div className="pdf-upload">
          <input 
            type="file" 
            accept=".pdf" 
            onChange={handleFileChange}
          />
          {fileError && <span className="upload-error">{fileError}</span>}
          {!fileError && fileName && <span className="upload-file-name">{fileName}</span>}
          {!fileError && <small>Máx. 10 MB</small>}
        </div>
      )}
      
      {activeTab === 'texto' && (
        <textarea 
          className="upload-textarea"
          placeholder="Contenido del material..." 
          value={content} 
          onChange={e => setContent(e.target.value)} 
        />
      )}
      
      {activeTab === 'link' && (
        <input 
          type="url" 
          className="upload-input"
          placeholder="https://..." 
          value={url} 
          onChange={e => setUrl(e.target.value)} 
        />
      )}
      
      <select 
        className="upload-select"
        value={unit} 
        onChange={e => setUnit(e.target.value)}
      >
        <option value="">Sin unidad</option>
        <option value="Unidad 1">Unidad 1</option>
        <option value="Unidad 2">Unidad 2</option>
        <option value="Unidad 3">Unidad 3</option>
      </select>
      
      <button 
        className="btn-primary upload-submit"
        onClick={handleSubmit}
        disabled={!title || (activeTab === 'pdf' && !fileName && !fileError)}
      >
        Guardar Material
      </button>
    </div>
  );
}
