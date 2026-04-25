// src/pages/Profesor/DashboardPage.tsx

import { useState } from 'react';
import { DashboardHeader } from '../../components/Profesor/DashboardHeader';
import { ComprehensionCard } from '../../components/Profesor/ComprehensionCard';
import { TemasDudososList } from '../../components/Profesor/TemasDudososList';
import { StudentList } from '../../components/Profesor/StudentList';
import { StudentDetailModal } from '../../components/Profesor/StudentDetailModal';
import { MOCK_STUDENTS, MOCK_METRICS } from '../../data/dashboardData';
import type { Student } from '../../data/dashboardData';

export function DashboardPage() {
  const [periodo, setPeriodo] = useState<'semana' | 'mes'>('semana');
  const [selectedStudent, setSelectedStudent] = useState<Student | null>(null);

  // In a real app, metrics would be fetched based on periodo
  const metrics = MOCK_METRICS;

  return (
    <div className="dashboard-page">
      <DashboardHeader periodo={periodo} onPeriodoChange={setPeriodo} />
      <ComprehensionCard metrics={metrics} />
      <TemasDudososList temas={metrics.temasDudosos} />
      <StudentList
        students={MOCK_STUDENTS}
        onStudentClick={setSelectedStudent}
      />
      {selectedStudent && (
        <StudentDetailModal
          student={selectedStudent}
          onClose={() => setSelectedStudent(null)}
        />
      )}
    </div>
  );
}
