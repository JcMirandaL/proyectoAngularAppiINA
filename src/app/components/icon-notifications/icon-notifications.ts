import { Component, inject, Inject } from '@angular/core';
import { MAT_SNACK_BAR_DATA } from '@angular/material/snack-bar';
import { MatIcon } from "@angular/material/icon";

@Component({
  selector: 'app-notification-snackbar',
  standalone: true,
  template: `
    <div class="snackbar-content">
      <mat-icon>{{ data.icon }}</mat-icon>
      <span>{{ data.message }}</span>
    </div>
  `,
  styles: [`
    .snackbar-content {
      display: flex;
      align-items: center;
      justify-content: center;
      text-align: center;
      gap: 2px;
    }

    mat-icon {
      font-size: 16.5px;
      justify-content: center;
      margin-top: 7px;
    }

   
  `],
  imports: [MatIcon]
})
export class IconNotifications {

  data = inject(MAT_SNACK_BAR_DATA);
}