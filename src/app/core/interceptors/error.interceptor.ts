import { Injectable } from '@angular/core';
import { HttpInterceptor, HttpRequest, HttpHandler, HttpEvent, HttpErrorResponse } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError, retry } from 'rxjs/operators';

import { ErrorHandlerService } from '../services/error-handler.service';
import { AuthService } from '../services/auth.service';

@Injectable()
export class ErrorInterceptor implements HttpInterceptor {

  constructor(
    private errorHandler: ErrorHandlerService,
    private authService: AuthService
  ) {}

  intercept(request: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
    return next.handle(request).pipe(
      retry(this.shouldRetry(request) ? 1 : 0),
      catchError((error: HttpErrorResponse) => {
        this.handleError(error, request);
        return throwError(error);
      })
    );
  }

  /**
   * Handle HTTP errors
   */
  private handleError(error: HttpErrorResponse, request: HttpRequest<any>): void {
    // Handle authentication errors
    if (error.status === 401) {
      this.handleUnauthorizedError(error, request);
      return;
    }

    // Handle forbidden errors
    if (error.status === 403) {
      this.handleForbiddenError(error, request);
      return;
    }

    // Handle other errors if they should be reported to user
    if (this.errorHandler.shouldReportToUser(error)) {
      this.errorHandler.handleHttpError(error);
    }
  }

  /**
   * Handle 401 Unauthorized errors
   */
  private handleUnauthorizedError(error: HttpErrorResponse, request: HttpRequest<any>): void {
    // Don't handle refresh token errors to avoid infinite loops
    if (request.url.includes('/auth/refresh')) {
      return;
    }

    // Don't handle login errors
    if (request.url.includes('/auth/login')) {
      return;
    }

    // Logout user if token is invalid
    if (this.authService.isAuthenticated()) {
      this.authService.logout();
    }
  }

  /**
   * Handle 403 Forbidden errors
   */
  private handleForbiddenError(error: HttpErrorResponse, request: HttpRequest<any>): void {
    // Log the forbidden access attempt
    console.warn('Forbidden access attempt:', {
      url: request.url,
      method: request.method,
      error: error.error
    });
  }

  /**
   * Determine if request should be retried
   */
  private shouldRetry(request: HttpRequest<any>): boolean {
    // Only retry GET requests
    if (request.method !== 'GET') {
      return false;
    }

    // Don't retry authentication requests
    if (request.url.includes('/auth/')) {
      return false;
    }

    // Don't retry file upload requests
    if (request.url.includes('/files/')) {
      return false;
    }

    return true;
  }
} 