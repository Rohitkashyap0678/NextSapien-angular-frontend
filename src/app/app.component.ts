import { Component, OnInit, OnDestroy, ViewChild } from '@angular/core';
import { MatSidenav } from '@angular/material/sidenav';
import { Router, NavigationEnd } from '@angular/router';
import { BreakpointObserver, Breakpoints } from '@angular/cdk/layout';
import { Subject } from 'rxjs';
import { takeUntil, filter } from 'rxjs/operators';

import { AuthService } from './core/services/auth.service';
import { ThemeService } from './core/services/theme.service';
import { IUser } from './shared/interfaces/user.interface';
import { environment } from '../environments/environment';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent implements OnInit, OnDestroy {
  @ViewChild('sidenav') sidenav!: MatSidenav;

  title = environment.appName;
  currentUser: IUser | null = null;
  isAuthenticated = false;
  isLoading = false;
  isMobile = false;
  isDarkTheme = false;
  
  private destroy$ = new Subject<void>();

  // Navigation menu items based on Figma design
  menuItems = [
    {
      icon: 'dashboard',
      label: 'Dashboard',
      route: '/dashboard',
      requiredAuth: true
    },
    {
      icon: 'compare_arrows',
      label: 'Compare Profiles',
      route: '/comparison',
      requiredAuth: true
    },
    {
      icon: 'analytics',
      label: 'Analytics',
      route: '/analytics',
      requiredAuth: true
    },
    {
      icon: 'person',
      label: 'Profile',
      route: '/profile',
      requiredAuth: true
    },
    {
      icon: 'settings',
      label: 'Settings',
      route: '/settings',
      requiredAuth: true
    },
    {
      icon: 'help',
      label: 'Help',
      route: '/help',
      requiredAuth: false
    }
  ];

  constructor(
    private authService: AuthService,
    private themeService: ThemeService,
    private router: Router,
    private breakpointObserver: BreakpointObserver
  ) {}

  ngOnInit(): void {
    this.initializeApp();
    this.setupResponsiveLayout();
    this.setupAuthSubscription();
    this.setupThemeSubscription();
    this.setupRouterSubscription();
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  /**
   * Initialize the application
   */
  private initializeApp(): void {
    // Check if user is authenticated
    this.isAuthenticated = this.authService.isAuthenticated();
    this.currentUser = this.authService.getCurrentUser();
    
    // Initialize theme
    this.themeService.initializeTheme();
  }

  /**
   * Setup responsive layout detection
   */
  private setupResponsiveLayout(): void {
    this.breakpointObserver
      .observe([Breakpoints.Handset, Breakpoints.TabletPortrait])
      .pipe(takeUntil(this.destroy$))
      .subscribe(result => {
        this.isMobile = result.matches;
        
        // Auto-close sidenav on mobile after navigation
        if (this.isMobile && this.sidenav?.opened) {
          this.closeSidenav();
        }
      });
  }

  /**
   * Setup authentication state subscription
   */
  private setupAuthSubscription(): void {
    // Subscribe to authentication changes
    this.authService.isAuthenticated$
      .pipe(takeUntil(this.destroy$))
      .subscribe(isAuth => {
        this.isAuthenticated = isAuth;
        
        if (!isAuth) {
          this.currentUser = null;
          this.router.navigate(['/auth/login']);
        }
      });

    // Subscribe to current user changes
    this.authService.currentUser$
      .pipe(takeUntil(this.destroy$))
      .subscribe(user => {
        this.currentUser = user;
      });

    // Subscribe to loading state
    this.authService.isLoading$
      .pipe(takeUntil(this.destroy$))
      .subscribe(isLoading => {
        this.isLoading = isLoading;
      });
  }

  /**
   * Setup theme subscription
   */
  private setupThemeSubscription(): void {
    this.themeService.isDarkTheme$
      .pipe(takeUntil(this.destroy$))
      .subscribe(isDark => {
        this.isDarkTheme = isDark;
      });
  }

  /**
   * Setup router subscription for navigation handling
   */
  private setupRouterSubscription(): void {
    this.router.events
      .pipe(
        filter(event => event instanceof NavigationEnd),
        takeUntil(this.destroy$)
      )
      .subscribe(() => {
        // Close sidenav on mobile after navigation
        if (this.isMobile && this.sidenav?.opened) {
          this.closeSidenav();
        }
      });
  }

  /**
   * Toggle sidenav
   */
  toggleSidenav(): void {
    if (this.sidenav) {
      this.sidenav.toggle();
    }
  }

  /**
   * Close sidenav
   */
  closeSidenav(): void {
    if (this.sidenav) {
      this.sidenav.close();
    }
  }

  /**
   * Navigate to route
   */
  navigateTo(route: string): void {
    this.router.navigate([route]);
  }

  /**
   * Toggle theme
   */
  toggleTheme(): void {
    this.themeService.toggleTheme();
  }

  /**
   * Logout user
   */
  logout(): void {
    this.authService.logout();
  }

  /**
   * Check if menu item should be shown
   */
  shouldShowMenuItem(item: any): boolean {
    if (item.requiredAuth && !this.isAuthenticated) {
      return false;
    }
    return true;
  }

  /**
   * Check if route is active
   */
  isRouteActive(route: string): boolean {
    return this.router.url.startsWith(route);
  }

  /**
   * Get user display name
   */
  getUserDisplayName(): string {
    return this.currentUser?.fullName || this.currentUser?.username || 'User';
  }

  /**
   * Get user avatar URL
   */
  getUserAvatarUrl(): string {
    return this.currentUser?.profileImage || 'assets/images/default-avatar.png';
  }

  /**
   * Handle image load errors
   */
  onImageError(event: Event): void {
    const target = event.target as HTMLImageElement;
    if (target) {
      target.src = 'assets/images/default-avatar.png';
    }
  }
} 