import { Injectable, ErrorHandler } from '@angular/core';
import { HttpErrorResponse } from '@angular/common/http';
import { ToastrService } from 'ngx-toastr';
import { environment } from '@environments/environment';

export interface ErrorInfo {
  message: string;
  stack?: string;
  url?: string;
  timestamp: Date;
  userAgent?: string;
  userId?: string;
}

@Injectable({
  providedIn: 'root'
})
export class ErrorHandlerService implements ErrorHandler {

  constructor(private toastr: ToastrService) {}

  /**
   * Handle errors globally
   */
  handleError(error: any): void {
    console.error('Global error caught:', error);

    if (error instanceof HttpErrorResponse) {
      this.handleHttpError(error);
    } else if (error instanceof Error) {
      this.handleJavaScriptError(error);
    } else {
      this.handleUnknownError(error);
    }
  }

  /**
   * Handle HTTP errors
   */
  handleHttpError(error: HttpErrorResponse): void {
    let errorMessage = 'An error occurred while communicating with the server.';
    let notificationTitle = 'Network Error';

    switch (error.status) {
      case 0:
        errorMessage = 'Network connection error. Please check your internet connection.';
        notificationTitle = 'Connection Error';
        break;
      case 400:
        errorMessage = error.error?.message || 'Bad request. Please check your input.';
        notificationTitle = 'Validation Error';
        break;
      case 401:
        errorMessage = 'Your session has expired. Please log in again.';
        notificationTitle = 'Authentication Required';
        break;
      case 403:
        errorMessage = 'You do not have permission to perform this action.';
        notificationTitle = 'Access Denied';
        break;
      case 404:
        errorMessage = 'The requested resource was not found.';
        notificationTitle = 'Not Found';
        break;
      case 409:
        errorMessage = error.error?.message || 'Conflict with current state.';
        notificationTitle = 'Conflict Error';
        break;
      case 422:
        errorMessage = error.error?.message || 'Validation failed.';
        notificationTitle = 'Validation Error';
        break;
      case 429:
        errorMessage = 'Too many requests. Please try again later.';
        notificationTitle = 'Rate Limit Exceeded';
        break;
      case 500:
        errorMessage = 'Internal server error. Please try again later.';
        notificationTitle = 'Server Error';
        break;
      case 502:
        errorMessage = 'Bad gateway. The server is temporarily unavailable.';
        notificationTitle = 'Server Unavailable';
        break;
      case 503:
        errorMessage = 'Service unavailable. Please try again later.';
        notificationTitle = 'Service Unavailable';
        break;
      default:
        errorMessage = error.error?.message || `HTTP Error ${error.status}: ${error.statusText}`;
        notificationTitle = 'Request Failed';
    }

    this.showErrorNotification(errorMessage, notificationTitle);
    this.logError({
      message: errorMessage,
      stack: error.error?.stack,
      url: error.url || undefined,
      timestamp: new Date(),
      userAgent: navigator.userAgent
    });
  }

  /**
   * Handle JavaScript runtime errors
   */
  handleJavaScriptError(error: Error): void {
    const errorMessage = error.message || 'An unexpected error occurred.';
    const notificationTitle = 'Application Error';

    // Only show notification for non-development environments
    if (environment.production) {
      this.showErrorNotification(errorMessage, notificationTitle);
    }

    this.logError({
      message: errorMessage,
      stack: error.stack,
      timestamp: new Date(),
      userAgent: navigator.userAgent
    });
  }

  /**
   * Handle unknown error types
   */
  handleUnknownError(error: any): void {
    const errorMessage = 'An unknown error occurred.';
    const notificationTitle = 'Unknown Error';

    if (environment.production) {
      this.showErrorNotification(errorMessage, notificationTitle);
    }

    this.logError({
      message: errorMessage,
      stack: String(error),
      timestamp: new Date(),
      userAgent: navigator.userAgent
    });
  }

  /**
   * Handle validation errors
   */
  handleValidationError(errors: Record<string, string[]>): void {
    const errorMessages = Object.values(errors).flat();
    const firstError = errorMessages[0] || 'Validation failed';
    
    this.showErrorNotification(firstError, 'Validation Error');
  }

  /**
   * Handle business logic errors
   */
  handleBusinessError(message: string, title?: string): void {
    this.showErrorNotification(message, title || 'Business Error');
  }

  /**
   * Show error notification to user
   */
  private showErrorNotification(message: string, title: string): void {
    this.toastr.error(message, title, {
      timeOut: 5000,
      progressBar: true,
      closeButton: true,
      tapToDismiss: true
    });
  }

  /**
   * Log error for debugging and monitoring
   */
  private logError(errorInfo: ErrorInfo): void {
    // Log to console in development
    if (!environment.production) {
      console.group('🚨 Error Details');
      console.error('Message:', errorInfo.message);
      console.error('Stack:', errorInfo.stack);
      console.error('URL:', errorInfo.url);
      console.error('Timestamp:', errorInfo.timestamp);
      console.error('User Agent:', errorInfo.userAgent);
      console.groupEnd();
    }

    // Send to logging service in production
    if (environment.production && environment.logging.enableRemoteLogging) {
      this.sendToLoggingService(errorInfo);
    }
  }

  /**
   * Send error to remote logging service
   */
  private sendToLoggingService(errorInfo: ErrorInfo): void {
    // Implementation for remote logging service
    // This could be Sentry, LogRocket, or custom logging endpoint
    try {
      // Example: Send to logging API
      // this.http.post('/api/logs/errors', errorInfo).subscribe();
    } catch (loggingError) {
      console.error('Failed to send error to logging service:', loggingError);
    }
  }

  /**
   * Create user-friendly error message
   */
  createUserFriendlyMessage(error: any): string {
    if (error instanceof HttpErrorResponse) {
      return error.error?.message || 'A network error occurred. Please try again.';
    }
    
    if (error instanceof Error) {
      return 'An unexpected error occurred. Please refresh the page and try again.';
    }
    
    return 'Something went wrong. Please try again later.';
  }

  /**
   * Check if error should be reported to user
   */
  shouldReportToUser(error: any): boolean {
    // Don't report 401 errors (handled by auth interceptor)
    if (error instanceof HttpErrorResponse && error.status === 401) {
      return false;
    }

    // Don't report network errors in development
    if (!environment.production && error instanceof HttpErrorResponse && error.status === 0) {
      return false;
    }

    return true;
  }
} 