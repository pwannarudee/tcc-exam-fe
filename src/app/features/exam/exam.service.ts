import { HttpClient } from '@angular/common/http';
import { inject, Injectable, signal } from '@angular/core';
import { Observable } from 'rxjs';
import { ApiResponse, Question, QuestionReq } from './exam.model';

@Injectable({ providedIn: 'root' })
export class ExamService {
  private readonly http = inject(HttpClient);
  private readonly apiUrl = 'http://localhost:8080/questions';

  private readonly _questions = signal<Question[]>([]);
  readonly questions = this._questions.asReadonly();

  loadQuestions(): void {
    this.http.get<ApiResponse<Question[]>>(this.apiUrl).subscribe((res) => {
      this._questions.set(res.data ?? []);
    });
  }

  addQuestion(req: QuestionReq): Observable<ApiResponse<Question>> {
    return this.http.post<ApiResponse<Question>>(this.apiUrl, req);
  }

  removeQuestion(id: number): Observable<ApiResponse<void>> {
    return this.http.delete<ApiResponse<void>>(`${this.apiUrl}/${id}`);
  }
}
