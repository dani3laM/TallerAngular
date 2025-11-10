import { HttpClientModule } from '@angular/common/http';
import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrl: './app.css',
  standalone: false,
})
export class AppComponent {
  protected readonly title = signal('mi-serie-app');
}
