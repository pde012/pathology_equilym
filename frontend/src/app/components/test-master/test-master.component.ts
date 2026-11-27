import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, NgForm } from '@angular/forms';
import { PathologyApiService } from '../../services/pathology-api.service';
import { TestMaster } from '../../models/pathology.models';

@Component({
  selector: 'app-test-master',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="container">

      <!-- Page Header -->
      <div class="page-header">
        <h2>📋 Test Master</h2>
        <p class="subtitle">Manage pathology tests: add, search, and view all tests.</p>
      </div>

      <!-- Alert Messages -->
      <div *ngIf="successMsg" class="alert alert-success">✅ {{ successMsg }}</div>
      <div *ngIf="errorMsg" class="alert alert-error">❌ {{ errorMsg }}</div>

      <!-- Add Test Form -->
      <div class="card">
        <div class="card-title">➕ Add New Test</div>
        <form #testForm="ngForm" (ngSubmit)="submitTest(testForm)">
          <div class="form-grid">
            <div class="form-group">
              <label>Test Name *</label>
              <input type="text" name="testName" [(ngModel)]="newTest.testName"
                     required minlength="2" #testName="ngModel"
                     placeholder="e.g. Complete Blood Count">
              <div *ngIf="testName.invalid && testName.touched" class="error-msg">
                Test name is required (min 2 chars).
              </div>
            </div>

            <div class="form-group">
              <label>Test Code *</label>
              <input type="text" name="testCode" [(ngModel)]="newTest.testCode"
                     required #testCode="ngModel"
                     placeholder="e.g. CBC">
              <div *ngIf="testCode.invalid && testCode.touched" class="error-msg">
                Test code is required.
              </div>
            </div>

            <div class="form-group">
              <label>Sample Type *</label>
              <select name="sampleType" [(ngModel)]="newTest.sampleType" required #sampleType="ngModel">
                <option value="">-- Select Sample Type --</option>
                <option value="Blood">Blood</option>
                <option value="Urine">Urine</option>
                <option value="Stool">Stool</option>
                <option value="Sputum">Sputum</option>
                <option value="Swab">Swab</option>
                <option value="Serum">Serum</option>
                <option value="Other">Other</option>
              </select>
              <div *ngIf="sampleType.invalid && sampleType.touched" class="error-msg">
                Sample type is required.
              </div>
            </div>

            <div class="form-group">
              <label>Normal Range</label>
              <input type="text" name="normalRange" [(ngModel)]="newTest.normalRange"
                     placeholder="e.g. 4.5–11.0 × 10³/μL">
            </div>

            <div class="form-group">
              <label>Price (₹) *</label>
              <input type="number" name="price" [(ngModel)]="newTest.price"
                     required min="1" #price="ngModel"
                     placeholder="e.g. 250">
              <div *ngIf="price.invalid && price.touched" class="error-msg">
                Valid price required.
              </div>
            </div>
          </div>

          <div class="section-actions">
            <button type="submit" class="btn btn-primary" [disabled]="submitting">
              <span *ngIf="submitting" class="spinner"></span>
              <span>{{ submitting ? 'Saving...' : '💾 Save Test' }}</span>
            </button>
            <button type="button" class="btn btn-secondary" (click)="resetForm(testForm)">
              🔄 Reset
            </button>
          </div>
        </form>
      </div>

      <!-- Search + List -->
      <div class="card">
        <div class="card-title">🔍 Test List</div>

        <div class="search-bar">
          <input type="text" [(ngModel)]="searchQuery" placeholder="Search by test name..."
                 (input)="onSearch()">
          <button class="btn btn-secondary" (click)="clearSearch()">✕ Clear</button>
        </div>

        <div *ngIf="loading" class="empty-state">
          <div class="spinner" style="border-color: #2980b9; border-top-color: transparent; width:32px; height:32px; margin:0 auto;"></div>
          <p>Loading tests...</p>
        </div>

        <div *ngIf="!loading">
          <div *ngIf="tests.length === 0" class="empty-state">
            <div class="icon">🧪</div>
            <p>No tests found. Add your first test above.</p>
          </div>

          <div *ngIf="tests.length > 0" class="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>#</th>
                  <th>Test Name</th>
                  <th>Code</th>
                  <th>Sample Type</th>
                  <th>Normal Range</th>
                  <th>Price (₹)</th>
                </tr>
              </thead>
              <tbody>
                <tr *ngFor="let t of tests; let i = index">
                  <td>{{ i + 1 }}</td>
                  <td><strong>{{ t.testName }}</strong></td>
                  <td><code>{{ t.testCode }}</code></td>
                  <td>{{ t.sampleType }}</td>
                  <td>{{ t.normalRange || '—' }}</td>
                  <td>₹ {{ t.price | number:'1.2-2' }}</td>
                </tr>
              </tbody>
            </table>
            <p class="count-label">Total: {{ tests.length }} test(s)</p>
          </div>
        </div>
      </div>

    </div>
  `,
  styles: [`
    .page-header {
      margin-bottom: 20px;
    }
    .page-header h2 {
      font-size: 1.8rem;
      color: #1a5276;
    }
    .subtitle {
      color: #7f8c8d;
      margin-top: 4px;
    }
    code {
      background: #eaf4fb;
      padding: 2px 8px;
      border-radius: 4px;
      font-family: monospace;
      color: #2980b9;
    }
    .count-label {
      text-align: right;
      color: #95a5a6;
      font-size: 0.85rem;
      margin-top: 10px;
    }
  `]
})
export class TestMasterComponent implements OnInit {
  tests: TestMaster[] = [];
  newTest: Partial<TestMaster> = {};
  searchQuery = '';
  submitting = false;
  loading = false;
  successMsg = '';
  errorMsg = '';

  constructor(private api: PathologyApiService) {}

  ngOnInit() {
    this.loadTests();
  }

  loadTests() {
    this.loading = true;
    this.api.getAllTests().subscribe({
      next: (data) => { this.tests = data; this.loading = false; },
      error: () => { this.loading = false; this.errorMsg = 'Failed to load tests.'; }
    });
  }

  submitTest(form: NgForm) {
    if (form.invalid) { form.form.markAllAsTouched(); return; }
    this.submitting = true;
    this.clearMessages();
    this.api.createTest(this.newTest as TestMaster).subscribe({
      next: (created) => {
        this.tests.unshift(created);
        this.successMsg = `Test "${created.testName}" added successfully!`;
        this.newTest = {};
        form.resetForm();
        this.submitting = false;
        setTimeout(() => this.successMsg = '', 4000);
      },
      error: (err) => {
        this.errorMsg = err.error?.error || err.error?.testCode || 'Failed to create test.';
        this.submitting = false;
        setTimeout(() => this.errorMsg = '', 5000);
      }
    });
  }

  onSearch() {
    if (this.searchQuery.trim().length === 0) {
      this.loadTests();
      return;
    }
    if (this.searchQuery.trim().length >= 1) {
      this.api.searchTests(this.searchQuery.trim()).subscribe({
        next: (data) => this.tests = data,
        error: () => this.errorMsg = 'Search failed.'
      });
    }
  }

  clearSearch() {
    this.searchQuery = '';
    this.loadTests();
  }

  resetForm(form: NgForm) {
    this.newTest = {};
    form.resetForm();
    this.clearMessages();
  }

  clearMessages() { this.successMsg = ''; this.errorMsg = ''; }
}
