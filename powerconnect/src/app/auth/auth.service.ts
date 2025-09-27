import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { StorageService } from '../shared/storage.service';
import { User } from '../shared/models';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private readonly sessionKey = 'pc_current_user';

  constructor(private storage: StorageService, private router: Router) { }

  getCurrentUser(): User | null {
    return this.storage.get<User>(this.sessionKey);
  }

  login(userId: string, password: string): boolean {
    const users = this.storage.get<User[]>('pc_users') ?? [];
    const user = users.find(u => u.userId === userId && u.password === password && (u.active ?? true));
    if (user) {
      this.storage.set(this.sessionKey, user);
      return true;
    }
    return false;
  }

  register(user: User): boolean {
    const users = this.storage.get<User[]>('pc_users') ?? [];
    if (users.some(u => u.userId === user.userId || u.email === user.email)) return false;
    users.push(user);
    this.storage.set('pc_users', users);
    return true;
  }

  logout() {
    this.storage.remove(this.sessionKey);
    this.router.navigateByUrl('/auth');
  }
}
