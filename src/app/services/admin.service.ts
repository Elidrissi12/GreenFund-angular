import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { API_BASE_URL } from '../config';

@Injectable({ providedIn: 'root' })
export class AdminService {
  constructor(private http: HttpClient) {}

  getPendingProjects(): Observable<any[]> {
    return this.http.get<any[]>(`${API_BASE_URL}/admin/projects/pending`);
  }

  validateProject(projectId: string, status: string): Observable<any> {
    return this.http.put<any>(
      `${API_BASE_URL}/admin/projects/${projectId}/validate`,
      {},
      { params: { status } }
    );
  }

  getUsers(): Observable<any[]> {
    return this.http.get<any[]>(`${API_BASE_URL}/admin/users`);
  }

  updateUserStatus(userId: string, active: boolean): Observable<void> {
    return this.http.put<void>(
      `${API_BASE_URL}/admin/users/${userId}/status`,
      {},
      { params: { active } }
    );
  }

  getStats(): Observable<any> {
    return this.http.get<any>(`${API_BASE_URL}/admin/stats`);
  }

  getTransactions(): Observable<any[]> {
    return this.http.get<any[]>(`${API_BASE_URL}/admin/transactions`);
  }
}


