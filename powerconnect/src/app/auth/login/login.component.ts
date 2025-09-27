import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../auth.service';
import { ToastService } from '../../shared/toast.service';

@Component({
  selector: 'app-login',
  template: `
    <div class="content" style="display:grid;place-items:center;min-height:80vh;">
      <form class="card glass" (ngSubmit)="submit()" style="width:min(420px, 90vw); padding:24px; display:flex; flex-direction:column; gap:12px;">
        <h2 style="margin:0 0 8px">Sign in to PowerConnect</h2>
        <label>
          <div style="opacity:.85; font-weight:600;">User ID</div>
          <input [(ngModel)]="userId" name="userId" required placeholder="e.g. john or admin" style="width:100%; padding:12px; border-radius:12px; border:1px solid var(--pc-border); background:rgba(255,255,255,.06); color:inherit;" />
        </label>
        <label>
          <div style="opacity:.85; font-weight:600;">Password</div>
          <input [(ngModel)]="password" name="password" type="password" required minlength="3" placeholder="••••••" style="width:100%; padding:12px; border-radius:12px; border:1px solid var(--pc-border); background:rgba(255,255,255,.06); color:inherit;" />
        </label>
        <label style="display:flex; gap:8px; align-items:center; opacity:.9;">
          <input type="checkbox" [(ngModel)]="remember" name="remember" /> Remember me
        </label>
        <button type="submit" class="btn">Login</button>
        <div style="opacity:.8; font-size:13px;">Demo: admin/admin123 or john/john123</div>
      </form>
    </div>
  `,
  styles: [
  ]
})
export class LoginComponent {
  userId = '';
  password = '';
  remember = true;
  constructor(private auth: AuthService, private router: Router, private toast: ToastService) {}

  submit() {
    const ok = this.auth.login(this.userId.trim(), this.password);
    if (!ok) {
      this.toast.error('Invalid credentials');
      return;
    }
    if (this.remember) localStorage.setItem('pc_remember', '1'); else localStorage.removeItem('pc_remember');
    const user = this.auth.getCurrentUser();
    this.toast.success(`Welcome back, ${user?.name ?? 'User'}!`);
    this.router.navigateByUrl(user?.role === 'admin' ? '/admin' : '/user');
  }
}
