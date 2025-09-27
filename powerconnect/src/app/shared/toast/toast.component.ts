import { Component } from '@angular/core';
import { ToastService } from '../../shared/toast.service';
import { ToastType } from '../models';

@Component({
  selector: 'app-toast',
  template: `
    <div class="toast" *ngIf="toasts.length">
      <div *ngFor="let t of toasts" class="toast-item" [class.toast-success]="t.type==='success'" [class.toast-error]="t.type==='error'" [class.toast-warning]="t.type==='warning'" [class.toast-info]="t.type==='info'">
        {{t.message}}
      </div>
    </div>
  `,
  styles: []
})
export class ToastComponent {
  toasts: { id: string; message: string; type: ToastType }[] = [];
  constructor(private toast: ToastService) {
    this.toast.stream$.subscribe(list => this.toasts = list);
  }
}
