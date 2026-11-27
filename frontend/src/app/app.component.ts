import { Component } from '@angular/core';
import { RouterOutlet, RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  template: `
    <div class="app-wrapper">
      <!-- Top Navbar -->
      <nav class="navbar">
        <div class="navbar-brand">
          <span class="brand-icon">🧪</span>
          <span class="brand-text">Pathology Module</span>
        </div>
        <div class="navbar-links">
          <a routerLink="/test-master" routerLinkActive="active" class="nav-link">
            📋 Test Master
          </a>
          <a routerLink="/test-order" routerLinkActive="active" class="nav-link">
            🧾 Test Orders
          </a>
          <a routerLink="/result-entry" routerLinkActive="active" class="nav-link">
            🔬 Result Entry
          </a>
        </div>
      </nav>

      <!-- Main Content -->
      <main class="main-content">
        <router-outlet></router-outlet>
      </main>

      <!-- Footer -->
      <footer class="footer">
        <span>Pathology Mini-Module &copy; 2024 | Spring Boot + Angular + MySQL</span>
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
      background: linear-gradient(135deg, #1a5276 0%, #2980b9 100%);
      color: #fff;
      padding: 0 24px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      height: 60px;
      box-shadow: 0 2px 8px rgba(0,0,0,0.2);
      position: sticky;
      top: 0;
      z-index: 100;
    }

    .navbar-brand {
      display: flex;
      align-items: center;
      gap: 10px;
      font-size: 1.3rem;
      font-weight: 700;
    }

    .brand-icon { font-size: 1.5rem; }

    .navbar-links {
      display: flex;
      gap: 6px;
    }

    .nav-link {
      color: rgba(255,255,255,0.85);
      text-decoration: none;
      padding: 8px 16px;
      border-radius: 6px;
      font-size: 0.9rem;
      font-weight: 600;
      transition: all 0.2s;
    }

    .nav-link:hover {
      background: rgba(255,255,255,0.15);
      color: #fff;
    }

    .nav-link.active {
      background: rgba(255,255,255,0.25);
      color: #fff;
    }

    .main-content {
      flex: 1;
      padding: 0;
    }

    .footer {
      background: #2c3e50;
      color: rgba(255,255,255,0.7);
      text-align: center;
      padding: 12px;
      font-size: 0.82rem;
    }
  `]
})
export class AppComponent {}
