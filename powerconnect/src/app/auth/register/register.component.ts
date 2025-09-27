import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../auth.service';
import { ToastService } from '../../shared/toast.service';
import { User } from '../../shared/models';

@Component({
  selector: 'app-register',
  template: `
    <div class="content" style="display:grid;place-items:center;min-height:80vh;">
      <form class="card glass" (ngSubmit)="submit()" style="width:min(520px, 92vw); padding:24px; display:grid; gap:12px; grid-template-columns: 1fr 1fr;">
        <h2 style="margin:0 0 8px; grid-column: 1 / -1;">Create your account</h2>
        <label>
          <div style="opacity:.85; font-weight:600;">Name</div>
          <input [(ngModel)]="model.name" name="name" required placeholder="John Doe" style="width:100%; padding:12px; border-radius:12px; border:1px solid var(--pc-border); background:rgba(255,255,255,.06); color:inherit;" />
        </label>
        <label>
          <div style="opacity:.85; font-weight:600;">Email</div>
          <input [(ngModel)]="model.email" name="email" required type="email" placeholder="john@example.com" style="width:100%; padding:12px; border-radius:12px; border:1px solid var(--pc-border); background:rgba(255,255,255,.06); color:inherit;" />
        </label>
        <label>
          <div style="opacity:.85; font-weight:600;">Mobile</div>
          <input [(ngModel)]="model.mobile" name="mobile" required placeholder="9999999999" style="width:100%; padding:12px; border-radius:12px; border:1px solid var(--pc-border); background:rgba(255,255,255,.06); color:inherit;" />
        </label>
        <label>
          <div style="opacity:.85; font-weight:600;">Address</div>
          <input [(ngModel)]="model.address" name="address" required placeholder="123 Main St" style="width:100%; padding:12px; border-radius:12px; border:1px solid var(--pc-border); background:rgba(255,255,255,.06); color:inherit;" />
        </label>
        <label>
          <div style="opacity:.85; font-weight:600;">User ID</div>
          <input [(ngModel)]="model.userId" name="userId" required placeholder="john" style="width:100%; padding:12px; border-radius:12px; border:1px solid var(--pc-border); background:rgba(255,255,255,.06); color:inherit;" />
        </label>
        <label>
          <div style="opacity:.85; font-weight:600;">Password</div>
          <input [(ngModel)]="model.password" name="password" required minlength="6" type="password" placeholder="••••••" style="width:100%; padding:12px; border-radius:12px; border:1px solid var(--pc-border); background:rgba(255,255,255,.06); color:inherit;" />
        </label>
        <div style="grid-column:1/-1; display:flex; justify-content:flex-end; gap:10px; margin-top:6px;">
          <button type="submit" class="btn">Register</button>
        </div>
      </form>
    </div>
  `,
  styles: [
  ]
})
export class RegisterComponent {
  model: User = {
    id: '', name: '', email: '', mobile: '', address: '', userId: '', password: '', role: 'user', active: true
  };
  constructor(private auth: AuthService, private router: Router, private toast: ToastService) {}
  submit() {
    if (!this.model.email.match(/^[^@\s]+@[^@\s]+\.[^@\s]+$/)) { this.toast.error('Enter a valid email'); return; }
    if ((this.model.password ?? '').length < 6) { this.toast.error('Password must be at least 6 characters'); return; }
    this.model.id = crypto.randomUUID?.() ?? Math.random().toString(36).slice(2);
    const ok = this.auth.register(this.model);
    if (!ok) { this.toast.error('User ID or email already exists'); return; }
    this.toast.success('Registration successful');
    this.router.navigateByUrl('/auth');
  }
}
