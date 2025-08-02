import { Injectable, Renderer2, RendererFactory2 } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { LocalStorageService } from 'ngx-webstorage';
import { environment } from '@environments/environment';

export enum ThemeMode {
  LIGHT = 'light',
  DARK = 'dark',
  AUTO = 'auto'
}

@Injectable({
  providedIn: 'root'
})
export class ThemeService {
  private readonly THEME_KEY = 'app_theme';
  private renderer: Renderer2;
  
  private isDarkThemeSubject = new BehaviorSubject<boolean>(false);
  private currentThemeSubject = new BehaviorSubject<ThemeMode>(ThemeMode.DARK);

  public isDarkTheme$ = this.isDarkThemeSubject.asObservable();
  public currentTheme$ = this.currentThemeSubject.asObservable();

  constructor(
    private rendererFactory: RendererFactory2,
    private storage: LocalStorageService
  ) {
    this.renderer = this.rendererFactory.createRenderer(null, null);
  }

  /**
   * Initialize theme based on stored preference or system preference
   */
  initializeTheme(): void {
    const storedTheme = this.getStoredTheme();
    const preferredTheme = storedTheme || environment.ui.defaultTheme;
    
    this.setTheme(preferredTheme as ThemeMode);
  }

  /**
   * Set application theme
   */
  setTheme(theme: ThemeMode): void {
    let isDark = false;

    switch (theme) {
      case ThemeMode.DARK:
        isDark = true;
        break;
      case ThemeMode.LIGHT:
        isDark = false;
        break;
      case ThemeMode.AUTO:
        isDark = this.getSystemPreference();
        break;
    }

    this.applyTheme(isDark);
    this.storeTheme(theme);
    this.currentThemeSubject.next(theme);
    this.isDarkThemeSubject.next(isDark);
  }

  /**
   * Toggle between light and dark theme
   */
  toggleTheme(): void {
    const currentTheme = this.currentThemeSubject.value;
    const newTheme = currentTheme === ThemeMode.DARK ? ThemeMode.LIGHT : ThemeMode.DARK;
    this.setTheme(newTheme);
  }

  /**
   * Get current theme mode
   */
  getCurrentTheme(): ThemeMode {
    return this.currentThemeSubject.value;
  }

  /**
   * Check if current theme is dark
   */
  isDarkTheme(): boolean {
    return this.isDarkThemeSubject.value;
  }

  /**
   * Apply theme to document
   */
  private applyTheme(isDark: boolean): void {
    const body = document.body;
    
    if (isDark) {
      this.renderer.addClass(body, 'dark-theme');
      this.renderer.removeClass(body, 'light-theme');
      this.setMetaThemeColor('#1a1a2e');
    } else {
      this.renderer.addClass(body, 'light-theme');
      this.renderer.removeClass(body, 'dark-theme');
      this.setMetaThemeColor('#ffffff');
    }

    // Update CSS custom properties
    this.updateCSSVariables(isDark);
  }

  /**
   * Update CSS custom properties based on theme
   */
  private updateCSSVariables(isDark: boolean): void {
    const root = document.documentElement;

    if (isDark) {
      root.style.setProperty('--primary-color', '#7c4dff');
      root.style.setProperty('--primary-dark', '#651fff');
      root.style.setProperty('--secondary-color', '#ff4081');
      root.style.setProperty('--background-dark', '#1a1a2e');
      root.style.setProperty('--background-darker', '#16213e');
      root.style.setProperty('--surface-dark', '#0f3460');
      root.style.setProperty('--text-primary', '#ffffff');
      root.style.setProperty('--text-secondary', '#b3b3b3');
      root.style.setProperty('--border-color', 'rgba(255, 255, 255, 0.12)');
    } else {
      root.style.setProperty('--primary-color', '#7c4dff');
      root.style.setProperty('--primary-dark', '#651fff');
      root.style.setProperty('--secondary-color', '#ff4081');
      root.style.setProperty('--background-dark', '#ffffff');
      root.style.setProperty('--background-darker', '#f5f5f5');
      root.style.setProperty('--surface-dark', '#fafafa');
      root.style.setProperty('--text-primary', '#212121');
      root.style.setProperty('--text-secondary', '#757575');
      root.style.setProperty('--border-color', 'rgba(0, 0, 0, 0.12)');
    }
  }

  /**
   * Set meta theme color for mobile browsers
   */
  private setMetaThemeColor(color: string): void {
    let metaTag = document.querySelector('meta[name="theme-color"]') as HTMLMetaElement;
    
    if (!metaTag) {
      metaTag = this.renderer.createElement('meta');
      this.renderer.setAttribute(metaTag, 'name', 'theme-color');
      this.renderer.appendChild(document.head, metaTag);
    }
    
    this.renderer.setAttribute(metaTag, 'content', color);
  }

  /**
   * Get system color scheme preference
   */
  private getSystemPreference(): boolean {
    if (typeof window !== 'undefined' && window.matchMedia) {
      return window.matchMedia('(prefers-color-scheme: dark)').matches;
    }
    return false;
  }

  /**
   * Store theme preference
   */
  private storeTheme(theme: ThemeMode): void {
    this.storage.store(this.THEME_KEY, theme);
  }

  /**
   * Get stored theme preference
   */
  private getStoredTheme(): string | null {
    return this.storage.retrieve(this.THEME_KEY);
  }

  /**
   * Listen to system theme changes
   */
  listenToSystemThemeChanges(): void {
    if (typeof window !== 'undefined' && window.matchMedia) {
      const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
      
      mediaQuery.addEventListener('change', (e) => {
        if (this.getCurrentTheme() === ThemeMode.AUTO) {
          this.applyTheme(e.matches);
          this.isDarkThemeSubject.next(e.matches);
        }
      });
    }
  }

  /**
   * Get available themes
   */
  getAvailableThemes(): Array<{ value: ThemeMode; label: string; icon: string }> {
    return [
      {
        value: ThemeMode.LIGHT,
        label: 'Light',
        icon: 'light_mode'
      },
      {
        value: ThemeMode.DARK,
        label: 'Dark',
        icon: 'dark_mode'
      },
      {
        value: ThemeMode.AUTO,
        label: 'Auto',
        icon: 'brightness_auto'
      }
    ];
  }
} 