import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { ToastType } from './models';

@Injectable({
  providedIn: 'root'
})
export class ToastService {
  private toasts$ = new BehaviorSubject<{ id: string; message: string; type: ToastType }[]>([]);
  stream$ = this.toasts$.asObservable();

  private push(message: string, type: ToastType) {
    const id = crypto.randomUUID?.() ?? Math.random().toString(36).slice(2);
    const next = [...this.toasts$.value, { id, message, type }];
    this.toasts$.next(next);
    setTimeout(() => this.remove(id), 3000);
  }

  remove(id: string) {
    this.toasts$.next(this.toasts$.value.filter(t => t.id !== id));
  }

  success(msg: string) { this.push(msg, 'success'); }
  error(msg: string) { this.push(msg, 'error'); }
  warning(msg: string) { this.push(msg, 'warning'); }
  info(msg: string) { this.push(msg, 'info'); }
}
