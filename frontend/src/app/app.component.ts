import { Component } from '@angular/core';
import { RouterOutlet, RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  template: `
    <div class="app-wrapper">
      <header class="navbar">
        <div class="navbar-inner">
          <div class="navbar-brand">
            <span class="brand-mark"></span>
            <span class="brand-text">Pathology LIMS</span>
          </div>
          <nav class="navbar-links">
            <a routerLink="/test-master" routerLinkActive="active" class="nav-link">
              Test Master
            </a>
            <a routerLink="/test-order" routerLinkActive="active" class="nav-link">
              Test Orders
            </a>
            <a routerLink="/result-entry" routerLinkActive="active" class="nav-link">
              Result Entry
            </a>
          </nav>
        </div>
      </header>

      <main class="main-content">
        <router-outlet></router-outlet>
      </main>

      <footer class="footer">
        <span>Pathology Module &middot; Laboratory Information System</span>
      </footer>
    </div>
  `,
  styles: [`
    .app-wrapper {
      min-height: 100vh;
      display: flex;
      flex-direction: column;
    }

    .navbar {
      background: #ffffff;
      border-bottom: 1px solid #e2e8f0;
      position: sticky;
      top: 0;
      z-index: 100;
    }

    .navbar-inner {
      max-width: 1120px;
      margin: 0 auto;
      padding: 0 20px;
      height: 56px;
      display: flex;
      align-items: center;
      justify-content: space-between;
    }

    .navbar-brand {
      display: flex;
      align-items: center;
      gap: 10px;
      font-size: 1rem;
      font-weight: 600;
      color: #0f172a;
      letter-spacing: -0.01em;
    }

    .brand-mark {
      width: 10px;
      height: 10px;
      border-radius: 2px;
      background: #0f766e;
      display: inline-block;
    }

    .navbar-links {
      display: flex;
      gap: 4px;
      height: 100%;
    }

    .nav-link {
      color: #64748b;
      text-decoration: none;
      padding: 0 14px;
      display: inline-flex;
      align-items: center;
      font-size: 0.875rem;
      font-weight: 500;
      border-bottom: 2px solid transparent;
      transition: color 0.15s ease, border-color 0.15s ease;
    }

    .nav-link:hover {
      color: #0f172a;
    }

    .nav-link.active {
      color: #0f766e;
      border-bottom-color: #0f766e;
      font-weight: 600;
    }

    .main-content {
      flex: 1;
    }

    .footer {
      background: #ffffff;
      border-top: 1px solid #e2e8f0;
      color: #64748b;
      text-align: center;
      padding: 14px 20px;
      font-size: 0.8125rem;
    }
  `]
})
export class AppComponent {}
