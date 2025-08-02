import { Injectable } from '@angular/core';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Router } from '@angular/router';
import { BehaviorSubject, Observable, throwError, timer } from 'rxjs';
import { map, tap, catchError, switchMap, takeWhile } from 'rxjs/operators';
import { ToastrService } from 'ngx-toastr';
import { LocalStorageService } from 'ngx-webstorage';

import { environment } from '@environments/environment';
import { 
  IUser, 
  IAuthTokens, 
  IAuthResponse, 
  ILoginRequest, 
  IRegisterRequest,
  IChangePasswordRequest
} from '@shared/interfaces/user.interface';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private readonly apiUrl = environment.apiUrl;
  private readonly tokenKey = 'access_token';
  private readonly refreshTokenKey = 'refresh_token';
  private readonly userKey = 'current_user';

  // Observable subjects for state management
  private isAuthenticatedSubject = new BehaviorSubject<boolean>(false);
  private currentUserSubject = new BehaviorSubject<IUser | null>(null);
  private isLoadingSubject = new BehaviorSubject<boolean>(false);

  // Public observables
  public isAuthenticated$ = this.isAuthenticatedSubject.asObservable();
  public currentUser$ = this.currentUserSubject.asObservable();
  public isLoading$ = this.isLoadingSubject.asObservable();

  // Auto-refresh timer
  private refreshTimer: any;

  constructor(
    private http: HttpClient,
    private router: Router,
    private toastr: ToastrService,
    private storage: LocalStorageService
  ) {
    this.initializeAuthState();
  }

  /**
   * Initialize authentication state from stored data
   */
  private initializeAuthState(): void {
    const token = this.getStoredToken();
    const user = this.getStoredUser();

    if (token && user) {
      this.isAuthenticatedSubject.next(true);
      this.currentUserSubject.next(user);
      this.scheduleTokenRefresh();
    }
  }

  /**
   * User login
   */
  login(credentials: ILoginRequest): Observable<IAuthResponse> {
    this.isLoadingSubject.next(true);

    return this.http.post<IAuthResponse>(`${this.apiUrl}/auth/login`, credentials)
      .pipe(
        tap((response: IAuthResponse) => {
          this.handleAuthSuccess(response);
          this.toastr.success('Welcome back!', 'Login Successful');
        }),
        catchError((error: HttpErrorResponse) => {
          this.handleAuthError(error);
          return throwError(error);
        }),
        tap(() => this.isLoadingSubject.next(false))
      );
  }

  /**
   * User registration
   */
  register(userData: IRegisterRequest): Observable<IAuthResponse> {
    this.isLoadingSubject.next(true);

    return this.http.post<IAuthResponse>(`${this.apiUrl}/auth/register`, userData)
      .pipe(
        tap((response: IAuthResponse) => {
          this.handleAuthSuccess(response);
          this.toastr.success('Account created successfully!', 'Registration Successful');
        }),
        catchError((error: HttpErrorResponse) => {
          this.handleAuthError(error);
          return throwError(error);
        }),
        tap(() => this.isLoadingSubject.next(false))
      );
  }

  /**
   * User logout
   */
  logout(): void {
    this.clearAuthData();
    this.isAuthenticatedSubject.next(false);
    this.currentUserSubject.next(null);
    this.cancelTokenRefresh();
    this.router.navigate(['/auth/login']);
    this.toastr.info('You have been logged out', 'Logout');
  }

  /**
   * Refresh JWT token
   */
  refreshToken(): Observable<IAuthTokens> {
    const refreshToken = this.getStoredRefreshToken();

    if (!refreshToken) {
      this.logout();
      return throwError('No refresh token available');
    }

    return this.http.post<IAuthTokens>(`${this.apiUrl}/auth/refresh`, { 
      refreshToken 
    }).pipe(
      tap((tokens: IAuthTokens) => {
        this.storeTokens(tokens);
        this.scheduleTokenRefresh();
      }),
      catchError((error: HttpErrorResponse) => {
        this.logout();
        return throwError(error);
      })
    );
  }

  /**
   * Get current user profile
   */
  getCurrentUserProfile(): Observable<IUser> {
    return this.http.get<IUser>(`${this.apiUrl}/auth/profile`)
      .pipe(
        tap((user: IUser) => {
          this.currentUserSubject.next(user);
          this.storeUser(user);
        }),
        catchError((error: HttpErrorResponse) => {
          if (error.status === 401) {
            this.logout();
          }
          return throwError(error);
        })
      );
  }

  /**
   * Change user password
   */
  changePassword(passwordData: IChangePasswordRequest): Observable<any> {
    return this.http.post(`${this.apiUrl}/auth/change-password`, passwordData)
      .pipe(
        tap(() => {
          this.toastr.success('Password changed successfully', 'Success');
        }),
        catchError((error: HttpErrorResponse) => {
          this.handleAuthError(error);
          return throwError(error);
        })
      );
  }

  /**
   * Verify email address
   */
  verifyEmail(token: string): Observable<any> {
    return this.http.post(`${this.apiUrl}/auth/verify-email`, { token })
      .pipe(
        tap(() => {
          this.toastr.success('Email verified successfully', 'Success');
        }),
        catchError((error: HttpErrorResponse) => {
          this.handleAuthError(error);
          return throwError(error);
        })
      );
  }

  /**
   * Check if user is authenticated
   */
  isAuthenticated(): boolean {
    return this.isAuthenticatedSubject.value;
  }

  /**
   * Get current user
   */
  getCurrentUser(): IUser | null {
    return this.currentUserSubject.value;
  }

  /**
   * Handle successful authentication
   */
  private handleAuthSuccess(response: IAuthResponse): void {
    this.storeTokens(response.tokens);
    this.storeUser(response.user);
    this.isAuthenticatedSubject.next(true);
    this.currentUserSubject.next(response.user);
    this.scheduleTokenRefresh();
  }

  /**
   * Handle authentication errors
   */
  private handleAuthError(error: HttpErrorResponse): void {
    let errorMessage = 'An error occurred. Please try again.';

    if (error.error?.message) {
      errorMessage = error.error.message;
    } else if (error.status === 401) {
      errorMessage = 'Invalid credentials';
    } else if (error.status === 403) {
      errorMessage = 'Access forbidden';
    } else if (error.status === 0) {
      errorMessage = 'Network error. Please check your connection.';
    }

    this.toastr.error(errorMessage, 'Authentication Error');
  }

  /**
   * Store authentication tokens
   */
  private storeTokens(tokens: IAuthTokens): void {
    this.storage.store(this.tokenKey, tokens.accessToken);
    this.storage.store(this.refreshTokenKey, tokens.refreshToken);
  }

  /**
   * Store user data
   */
  private storeUser(user: IUser): void {
    this.storage.store(this.userKey, user);
  }

  /**
   * Get stored access token
   */
  private getStoredToken(): string | null {
    return this.storage.retrieve(this.tokenKey);
  }

  /**
   * Get stored refresh token
   */
  private getStoredRefreshToken(): string | null {
    return this.storage.retrieve(this.refreshTokenKey);
  }

  /**
   * Get stored user data
   */
  private getStoredUser(): IUser | null {
    return this.storage.retrieve(this.userKey);
  }

  /**
   * Clear all authentication data
   */
  private clearAuthData(): void {
    this.storage.clear(this.tokenKey);
    this.storage.clear(this.refreshTokenKey);
    this.storage.clear(this.userKey);
  }

  /**
   * Schedule automatic token refresh
   */
  private scheduleTokenRefresh(): void {
    this.cancelTokenRefresh();

    // Refresh token 5 minutes before expiry
    const refreshInterval = (environment.auth.tokenExpirationTime - 5 * 60) * 1000;
    
    this.refreshTimer = timer(refreshInterval).pipe(
      switchMap(() => this.refreshToken()),
      takeWhile(() => this.isAuthenticated())
    ).subscribe({
      error: () => this.logout()
    });
  }

  /**
   * Cancel token refresh timer
   */
  private cancelTokenRefresh(): void {
    if (this.refreshTimer) {
      this.refreshTimer.unsubscribe();
      this.refreshTimer = null;
    }
  }
} 