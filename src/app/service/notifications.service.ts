
import { Injectable, inject } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';
import { IconNotifications } from '../components/icon-notifications/icon-notifications';

@Injectable({
  providedIn: 'root'
})
export class NotificationService {

  private snackBar = inject(MatSnackBar);

  private open(message: string, type: string, icon: string) {
    this.snackBar.openFromComponent(IconNotifications, {
      duration: 4000,
      data: { message, icon },
      panelClass: [`snackbar-${type}`],
      verticalPosition: 'top',
      horizontalPosition: 'center',
    });
  }

  success(message: string) {
    this.open(message, 'success', 'check_circle');
  }

  error(message: string) {
    this.open(message, 'error', 'error');
  }

  warning(message: string) {
    this.open(message, 'warning', 'warning');
  }


}