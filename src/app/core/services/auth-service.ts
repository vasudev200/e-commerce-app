import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, tap, catchError, of, throwError, map } from 'rxjs';
import { environment } from '../../../environments/environment';

export interface User {
  id: number;
  username: string;
  email: string;
  image: string;
}
export interface DummyJSONLoginResponse {
  accessToken?: string;
  refreshToken?: string;
  id: number;
  username: string;
  email: string;
  image: string;
}

export interface LoginResponse {
  token: string;
  id: number;
  username: string;
  email: string;
  image: string;
}

export interface SignupPayload {
  username: string;
  email: string;
  password: string;
}

export interface SignupResponse {
  id: number;
  username: string;
  email: string;
  image?: string;
}

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private apiUrl = environment.apiUrl;
  private localUsersKey = 'localUsers';

  constructor(private http: HttpClient) {}

  login(credentials: { username: string; password: string }): Observable<LoginResponse> {
    return this.http.post<DummyJSONLoginResponse>(`${this.apiUrl}/auth/login`, credentials).pipe(
      map((response) => {
        const normalized: LoginResponse = {
          token: response.accessToken || response.refreshToken || '',
          id: response.id,
          username: response.username,
          email: response.email,
          image: response.image,
        };
        this.persistLogin(normalized);
        return normalized;
      }),
      catchError((err) => {
        const local = this.tryLocalLogin(credentials.username, credentials.password);
        if (local) {
          this.persistLogin(local);
          return of(local);
        }
        return throwError(() => err);
      })
    );
  }

  signup(payload: SignupPayload): Observable<SignupResponse> {
    return this.http.post<SignupResponse>(`${this.apiUrl}/users/add`, payload).pipe(
      tap((res) => {
        this.saveLocalUser({
          username: res.username,
          email: res.email,
          password: payload.password,
        });
      })
    );
  }

  logout(): void {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
  }

  isAuthenticated(): boolean {
    return !!localStorage.getItem('token');
  }

  getToken(): string | null {
    return localStorage.getItem('token');
  }

  private persistLogin(response: LoginResponse) {
    const user: User = {
      id: response.id,
      username: response.username,
      email: response.email,
      image: response.image,
    };
    localStorage.setItem('token', response.token);
    localStorage.setItem('user', JSON.stringify(user));
  }

  private getLocalUsers(): SignupPayload[] {
    try {
      const raw = localStorage.getItem(this.localUsersKey);
      return raw ? (JSON.parse(raw) as SignupPayload[]) : [];
    } catch {
      return [];
    }
  }

  private saveLocalUser(user: SignupPayload) {
    const users = this.getLocalUsers();
    const filtered = users.filter((u) => u.username !== user.username);
    filtered.push(user);
    localStorage.setItem(this.localUsersKey, JSON.stringify(filtered));
  }

  private tryLocalLogin(usernameOrEmail: string, password: string): LoginResponse | null {
    const users = this.getLocalUsers();
    const found = users.find(
      (u) =>
        (u.username === usernameOrEmail || u.email === usernameOrEmail) &&
        u.password === password
    );
    if (!found) {
      return null;
    }
    const fakeToken = `local-${btoa(found.username + ':' + Date.now())}`;
    return {
      token: fakeToken,
      id: Date.now(),
      username: found.username,
      email: found.email,
      image: 'https://via.placeholder.com/64?text=U',
    };
  }

  getUser(): User | null {
    try {
      const userStr = localStorage.getItem('user');
      return userStr ? (JSON.parse(userStr) as User) : null;
    } catch {
      return null;
    }
  }
}
