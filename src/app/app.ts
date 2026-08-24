import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { AuthLayout } from "./feature/auth/auth-layout/auth-layout";


@Component({
  selector: 'app-root',
  imports: [AuthLayout, RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('exam_online');
}
