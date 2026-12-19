import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { TemporaryAuthService } from './temporary-auth.service';

@Component({
  selector: 'app-root',
  imports: [FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  private readonly hints = [
    'The password has 8 letters and 1 special character...',
    'The last 3 letters are CAPITALIZED.',
    'The special character is used when showing strong emotions.',
    'The first two characters are 我.'
  ];

  protected readonly password = signal('');
  protected readonly message = signal('');
  protected readonly messageType = signal<'error' | 'success' | ''>('');
  private readonly nextHintIndex = signal(0);

  constructor(private readonly auth: TemporaryAuthService) {}

  protected onPasswordInput(value: string): void {
    this.password.set(value);
    this.message.set('');
    this.messageType.set('');
  }

  protected submit(): void {
    if (this.auth.authenticate(this.password())) {
      this.message.set('You made it! Welcome, little moonbeam.');
      this.messageType.set('success');
      return;
    }

    const hintIndex = this.nextHintIndex();
    if (hintIndex < this.hints.length) {
      this.message.set(this.hints[hintIndex]);
      this.nextHintIndex.set(hintIndex + 1);
    } else {
      this.message.set("I've already given you all the clues!");
    }
    this.messageType.set('error');
  }
}
