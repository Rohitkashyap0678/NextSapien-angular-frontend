import { Injectable } from '@angular/core';
import { HttpInterceptor, HttpRequest, HttpHandler, HttpEvent } from '@angular/common/http';
import { Observable } from 'rxjs';
import { finalize } from 'rxjs/operators';

import { LoadingService } from '../services/loading.service';

@Injectable()
export class LoadingInterceptor implements HttpInterceptor {
  private activeRequests = 0;
  private skippedUrls = [
    '/auth/refresh',
    '/health',
    '/ping'
  ];

  constructor(private loadingService: LoadingService) {}

  intercept(request: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
    // Skip loading for certain URLs
    if (this.shouldSkipUrl(request.url)) {
      return next.handle(request);
    }

    // Skip loading if request has custom header to skip loading
    if (request.headers.has('X-Skip-Loading')) {
      const modifiedRequest = request.clone({
        headers: request.headers.delete('X-Skip-Loading')
      });
      return next.handle(modifiedRequest);
    }

    // Start loading
    this.startLoading(request);

    return next.handle(request).pipe(
      finalize(() => this.stopLoading(request))
    );
  }

  /**
   * Start loading for a request
   */
  private startLoading(request: HttpRequest<any>): void {
    this.activeRequests++;
    
    if (this.activeRequests === 1) {
      const message = this.getLoadingMessage(request);
      this.loadingService.startLoading('http-requests', message);
    }
  }

  /**
   * Stop loading for a request
   */
  private stopLoading(request: HttpRequest<any>): void {
    this.activeRequests--;
    
    if (this.activeRequests === 0) {
      this.loadingService.stopLoading('http-requests');
    }
    
    // Ensure we never go below 0
    if (this.activeRequests < 0) {
      this.activeRequests = 0;
    }
  }

  /**
   * Check if URL should be skipped
   */
  private shouldSkipUrl(url: string): boolean {
    return this.skippedUrls.some(skippedUrl => url.includes(skippedUrl));
  }

  /**
   * Get loading message based on request
   */
  private getLoadingMessage(request: HttpRequest<any>): string {
    const method = request.method.toUpperCase();
    const url = request.url;

    // Customize messages based on URL patterns
    if (url.includes('/auth/login')) {
      return 'Signing in...';
    }
    
    if (url.includes('/auth/register')) {
      return 'Creating account...';
    }
    
    if (url.includes('/comparison')) {
      if (method === 'POST') {
        return 'Creating comparison...';
      }
      return 'Loading comparisons...';
    }
    
    if (url.includes('/files/upload')) {
      return 'Uploading file...';
    }
    
    if (url.includes('/analytics')) {
      return 'Loading analytics...';
    }
    
    if (url.includes('/profile')) {
      if (method === 'PUT' || method === 'PATCH') {
        return 'Updating profile...';
      }
      return 'Loading profile...';
    }

    // Default messages based on HTTP method
    switch (method) {
      case 'GET':
        return 'Loading...';
      case 'POST':
        return 'Creating...';
      case 'PUT':
      case 'PATCH':
        return 'Updating...';
      case 'DELETE':
        return 'Deleting...';
      default:
        return 'Processing...';
    }
  }
} 