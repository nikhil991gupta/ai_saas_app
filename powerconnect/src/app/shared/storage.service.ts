import { Injectable } from '@angular/core';
import { Announcement, Bill, Complaint, User } from './models';

@Injectable({
  providedIn: 'root'
})
export class StorageService {
  constructor() {
    this.seed();
  }

  get<T>(key: string): T | null {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) as T : null;
    } catch {
      return null;
    }
  }

  set<T>(key: string, value: T) {
    localStorage.setItem(key, JSON.stringify(value));
  }

  remove(key: string) {
    localStorage.removeItem(key);
  }

  push<T>(key: string, item: T) {
    const list = this.get<T[]>(key) ?? [];
    list.push(item);
    this.set(key, list);
  }

  private ensureKey<T>(key: string, fallback: T) {
    const has = this.get<T>(key);
    if (has === null) this.set(key, fallback);
  }

  private seed() {
    this.ensureKey<User[]>('pc_users', []);
    this.ensureKey<Bill[]>('pc_bills', []);
    this.ensureKey<Complaint[]>('pc_complaints', []);
    this.ensureKey<Announcement[]>('pc_announcements', []);
    this.ensureKey('pc_chats', [] as any[]);

    const users = this.get<User[]>('pc_users')!;
    if (!users.length) {
      const admin: User = {
        id: crypto.randomUUID?.() ?? 'admin-id',
        name: 'PowerConnect Admin',
        email: 'admin@powerconnect.local',
        mobile: '0000000000',
        address: 'HQ',
        userId: 'admin',
        password: 'admin123',
        role: 'admin',
        active: true
      };
      const demoUser: User = {
        id: crypto.randomUUID?.() ?? 'user-id',
        name: 'John Doe',
        email: 'john@example.com',
        mobile: '9999999999',
        address: '123 Main St',
        userId: 'john',
        password: 'john123',
        role: 'user',
        active: true
      };
      this.set('pc_users', [admin, demoUser]);

      const now = new Date();
      const bills: Bill[] = Array.from({ length: 6 }).map((_, i) => {
        const d = new Date(now);
        d.setMonth(now.getMonth() - i);
        const paid = i > 0;
        return {
          billId: crypto.randomUUID?.() ?? `b-${i}`,
          consumerId: demoUser.id,
          billNumber: `PC-${d.getFullYear()}${String(d.getMonth()+1).padStart(2,'0')}-${Math.floor(Math.random()*9000+1000)}`,
          amount: Math.round(40 + Math.random() * 160),
          dueDate: new Date(d.getFullYear(), d.getMonth(), 25).toISOString(),
          status: paid ? 'PAID' : 'UNPAID',
          paymentDate: paid ? new Date(d.getFullYear(), d.getMonth(), 24).toISOString() : undefined,
          scheduledPaymentDate: null
        };
      });
      this.set('pc_bills', bills);

      const complaints: Complaint[] = [
        {
          complaintId: crypto.randomUUID?.() ?? 'c-1',
          consumerId: demoUser.id,
          type: 'Billing',
          category: 'Overcharge',
          description: 'Charged higher than expected for last month bill.',
          status: 'Pending',
          createdDate: new Date().toISOString()
        }
      ];
      this.set('pc_complaints', complaints);
    }
  }
}
