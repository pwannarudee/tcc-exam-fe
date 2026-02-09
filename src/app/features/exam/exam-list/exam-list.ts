import { Component, inject, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ExamService } from '../exam.service';

@Component({
  selector: 'app-exam-list',
  imports: [RouterLink],
  templateUrl: './exam-list.html',
  styleUrl: './exam-list.css',
})
export class ExamList implements OnInit {
  private readonly examService = inject(ExamService);
  readonly questions = this.examService.questions;

  ngOnInit(): void {
    this.examService.loadQuestions();
  }

  removeQuestion(id: number): void {
    this.examService.removeQuestion(id).subscribe(() => {
      this.examService.loadQuestions();
    });
  }
}
