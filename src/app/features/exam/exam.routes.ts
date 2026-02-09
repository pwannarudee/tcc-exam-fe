import { Routes } from '@angular/router';
import { ExamList } from './exam-list/exam-list';
import { ExamForm } from './exam-form/exam-form';

export const examRoutes: Routes = [
  { path: '', component: ExamList },
  { path: 'add', component: ExamForm },
];
