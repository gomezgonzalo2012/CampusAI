import { UploadForm } from '../../components/Profesor/UploadForm';
import { MaterialList } from '../../components/Profesor/MaterialList';

export function UploadMaterialPage() {
  return (
    <div className="upload-material-page">
      <div className="materials-header">
        <h1>Gestionar Material</h1>
        <p>Subí contenido para que tus alumnos puedan consultarlo con el chatbot.</p>
      </div>
      <UploadForm />
      <MaterialList />
    </div>
  );
}
