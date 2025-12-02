import { Injectable, computed, signal, PLATFORM_ID, inject } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { tap } from 'rxjs/operators';
import { Observable } from 'rxjs';
import { API_BASE_URL } from '../config';

interface LoginResponse {
  token: string;
  role: string;
  // autres champs éventuels renvoyés par le backend
}

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly platformId = inject(PLATFORM_ID);
  private readonly TOKEN_KEY = 'jwt_token';
  private readonly ROLE_KEY = 'user_role';

  private _token = signal<string | null>(null);
  private _role = signal<string | null>(null);

  readonly token$ = computed(() => this._token());
  readonly role$ = computed(() => this._role());
  readonly isLoggedIn$ = computed(() => !!this._token());

  constructor(private http: HttpClient) {
    // Initialiser les valeurs seulement côté client
    if (isPlatformBrowser(this.platformId)) {
      this._token.set(this.readToken());
      this._role.set(this.readRole());
    }
  }

  login(email: string, password: string): Observable<LoginResponse> {
    return this.http
      .post<LoginResponse>(`${API_BASE_URL}/auth/login`, { email, password })
      .pipe(
        tap((res) => {
          this.setSession(res.token, res.role);
        })
      );
  }

  logout(): void {
    this.clearSession();
  }

  get token(): string | null {
    return this._token();
  }

  get role(): string | null {
    return this._role();
  }

  private setSession(token: string, role: string): void {
    if (isPlatformBrowser(this.platformId)) {
      localStorage.setItem(this.TOKEN_KEY, token);
      localStorage.setItem(this.ROLE_KEY, role);
    }
    this._token.set(token);
    this._role.set(role);
  }

  private clearSession(): void {
    if (isPlatformBrowser(this.platformId)) {
      localStorage.removeItem(this.TOKEN_KEY);
      localStorage.removeItem(this.ROLE_KEY);
    }
    this._token.set(null);
    this._role.set(null);
  }

  private readToken(): string | null {
    if (isPlatformBrowser(this.platformId)) {
      return localStorage.getItem(this.TOKEN_KEY);
    }
    return null;
  }

  private readRole(): string | null {
    if (isPlatformBrowser(this.platformId)) {
      return localStorage.getItem(this.ROLE_KEY);
    }
    return null;
  }
}


