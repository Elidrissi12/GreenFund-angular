import { Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AdminService } from '../../services/admin.service';

@Component({
  selector: 'app-pending-projects',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './pending-projects.component.html',
  styleUrl: './pending-projects.component.css',
})
export class PendingProjectsComponent implements OnInit {
  private adminService = inject(AdminService);

  loading = signal(true);
  error = signal<string | null>(null);
  projects = signal<any[]>([]);

  ngOnInit(): void {
    this.refresh();
  }

  refresh(): void {
    this.loading.set(true);
    this.error.set(null);
    this.adminService.getPendingProjects().subscribe({
      next: (data) => {
        this.projects.set(data);
        this.loading.set(false);
      },
      error: (err) => {
        console.error(err);
        this.error.set('Impossible de charger les projets en attente.');
        this.loading.set(false);
      },
    });
  }

  validate(projectId: string, status: 'APPROVED' | 'REJECTED'): void {
    this.adminService.validateProject(projectId, status).subscribe({
      next: () => this.refresh(),
      error: (err) => {
        console.error(err);
        this.error.set('Échec de la mise à jour du statut du projet.');
      },
    });
  }
}


