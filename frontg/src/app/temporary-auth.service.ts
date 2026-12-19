import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class TemporaryAuthService {
  // Change this value to update the temporary mock login password.
  private readonly expectedPassword = 'woshiGAY!';

  authenticate(password: string): boolean {
    return password === this.expectedPassword;
  }
}

