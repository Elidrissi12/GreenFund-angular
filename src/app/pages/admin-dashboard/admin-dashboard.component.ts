import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-admin-dashboard',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './admin-dashboard.component.html',
  styleUrl: './admin-dashboard.component.css',
})
export class AdminDashboardComponent {
  private auth = inject(AuthService);
  private router = inject(Router);

  get role(): string | null {
    return this.auth.role;
  }

  logout(): void {
    this.auth.logout();
    this.router.navigate(['/login']);
  }
}


