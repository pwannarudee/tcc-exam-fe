import { HttpErrorResponse } from '@angular/common/http';
import { ChangeDetectorRef, Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { ExamService } from '../exam.service';

@Component({
  selector: 'app-exam-form',
  imports: [FormsModule],
  templateUrl: './exam-form.html',
  styleUrl: './exam-form.css',
})
export class ExamForm {
  private readonly examService = inject(ExamService);
  private readonly router = inject(Router);
  private readonly cdr = inject(ChangeDetectorRef);

  questionText = '';
  choice1 = '';
  choice2 = '';
  choice3 = '';
  choice4 = '';

  submitted = false;
  errorMessage = '';

  get isValid(): boolean {
    return (
      this.questionText.trim() !== '' &&
      this.choice1.trim() !== '' &&
      this.choice2.trim() !== '' &&
      this.choice3.trim() !== '' &&
      this.choice4.trim() !== ''
    );
  }

  save(): void {
    this.submitted = true;
    if (!this.isValid) return;

    this.examService
      .addQuestion({
        questionText: this.questionText,
        choices: [
          { number: 1, choiceText: this.choice1 },
          { number: 2, choiceText: this.choice2 },
          { number: 3, choiceText: this.choice3 },
          { number: 4, choiceText: this.choice4 },
        ],
      })
      .subscribe({
        next: () => this.router.navigate(['/exam']),
        error: (err: HttpErrorResponse) => {
          this.errorMessage = err.error?.message ?? 'ไม่สามารถบันทึกข้อสอบได้ กรุณาลองใหม่อีกครั้ง';
          this.cdr.detectChanges();
        },
      });
  }

  closeModal(): void {
    this.errorMessage = '';
  }

  cancel(): void {
    this.router.navigate(['/exam']);
  }
}
