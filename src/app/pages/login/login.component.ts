import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css',
})
export class LoginComponent {
  private auth = inject(AuthService);
  private router = inject(Router);
  private route = inject(ActivatedRoute);

  email = '';
  password = '';
  loading = signal(false);
  error = signal<string | null>(null);

  submit(): void {
    if (!this.email || !this.password) {
      this.error.set("Veuillez renseigner l'email et le mot de passe.");
      return;
    }

    this.loading.set(true);
    this.error.set(null);

    this.auth.login(this.email, this.password).subscribe({
      next: (res) => {
        if (res.role !== 'ADMIN') {
          this.error.set('Accès refusé : cet espace est réservé aux administrateurs.');
          this.auth.logout();
          this.loading.set(false);
          return;
        }
        this.loading.set(false);
        // Rediriger vers l'URL de retour ou vers la page d'accueil
        const returnUrl = this.route.snapshot.queryParams['returnUrl'] || '/';
        this.router.navigate([returnUrl]);
      },
      error: (err) => {
        console.error(err);
        this.error.set('Échec de la connexion. Vérifiez vos identifiants.');
        this.loading.set(false);
      },
    });
  }
}


