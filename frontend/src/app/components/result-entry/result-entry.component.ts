import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, NgForm } from '@angular/forms';
import { PathologyApiService } from '../../services/pathology-api.service';
import { TestResult, TestOrder } from '../../models/pathology.models';

@Component({
  selector: 'app-result-entry',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="container">

      <div class="page-header">
        <h2>Result Entry</h2>
        <p class="subtitle">Enter test results for completed orders and download reports.</p>
      </div>

      <div *ngIf="successMsg" class="alert alert-success">{{ successMsg }}</div>
      <div *ngIf="errorMsg" class="alert alert-error">{{ errorMsg }}</div>

      <!-- Result Entry Form -->
      <div class="card">
        <div class="card-title">Enter Result</div>
        <form #resultForm="ngForm" (ngSubmit)="submitResult(resultForm)">

          <div class="form-group">
            <label>Select Pending Order *</label>
            <select name="orderId" [(ngModel)]="newResult.orderId" required #orderId="ngModel"
                    (change)="onOrderSelect()">
              <option [value]="undefined">-- Select Order --</option>
              <option *ngFor="let o of pendingOrders" [value]="o.id">
                {{ o.orderNumber }} — {{ o.patientName }} | {{ o.testName }}
              </option>
            </select>
            <div *ngIf="orderId.invalid && orderId.touched" class="error-msg">
              Please select an order.
            </div>
          </div>

          <!-- Selected Order Info -->
          <div *ngIf="selectedOrder" class="order-info-box">
            <h4>Order Details</h4>
            <div class="info-grid">
              <div><span class="info-label">Order No:</span> {{ selectedOrder.orderNumber }}</div>
              <div><span class="info-label">Patient:</span> {{ selectedOrder.patientName }}</div>
              <div><span class="info-label">Test:</span> {{ selectedOrder.testName }}</div>
              <div><span class="info-label">Sample:</span> {{ selectedOrder.sampleType }}</div>
            </div>
          </div>

          <div class="form-grid">
            <div class="form-group">
              <label>Result Value *</label>
              <input type="text" name="resultValue" [(ngModel)]="newResult.resultValue"
                     required #resultValue="ngModel"
                     placeholder="e.g. 7.5 × 10³/μL">
              <div *ngIf="resultValue.invalid && resultValue.touched" class="error-msg">
                Result value is required.
              </div>
            </div>

            <div class="form-group" style="grid-column: 1 / -1">
              <label>Technician Notes</label>
              <textarea name="technicianNotes" [(ngModel)]="newResult.technicianNotes"
                        rows="3" placeholder="Optional notes from technician..."></textarea>
            </div>
          </div>

          <div class="section-actions">
            <button type="submit" class="btn btn-success" [disabled]="submitting || !newResult.orderId">
              <span *ngIf="submitting" class="spinner"></span>
              {{ submitting ? 'Saving...' : 'Mark as Completed' }}
            </button>
            <button type="button" class="btn btn-secondary" (click)="resetForm(resultForm)">
              Reset
            </button>
          </div>
        </form>
      </div>

      <!-- Completed Results -->
      <div class="card">
        <div class="card-title">Completed Results</div>

        <div *ngIf="loadingResults" class="empty-state"><p>Loading results...</p></div>

        <div *ngIf="!loadingResults">
          <div *ngIf="completedResults.length === 0" class="empty-state">
            <p>No completed results yet.</p>
          </div>

          <div *ngIf="completedResults.length > 0" class="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>Order No.</th>
                  <th>Patient</th>
                  <th>Test</th>
                  <th>Result</th>
                  <th>Technician Notes</th>
                  <th>Reported At</th>
                  <th>Report</th>
                </tr>
              </thead>
              <tbody>
                <tr *ngFor="let r of completedResults">
                  <td><strong>{{ r.orderNumber }}</strong></td>
                  <td>{{ r.patientName }}</td>
                  <td>{{ r.testName }}</td>
                  <td><strong style="color: #15803d;">{{ r.resultValue }}</strong></td>
                  <td>{{ r.technicianNotes || '—' }}</td>
                  <td>{{ r.enteredAt | date:'dd-MM-yyyy HH:mm' }}</td>
                  <td>
                    <button class="btn btn-info" style="padding: 4px 10px; font-size: 0.8125rem"
                            (click)="downloadPdf(r.orderId)" [disabled]="downloadingId === r.orderId">
                      <span *ngIf="downloadingId === r.orderId" class="spinner"></span>
                      Download PDF
                    </button>
                  </td>
                </tr>
              </tbody>
            </table>
            <p class="count-label">Total: {{ completedResults.length }} result(s)</p>
          </div>
        </div>
      </div>

    </div>
  `,
  styles: [`
    .order-info-box {
      background: #f8fafc;
      border: 1px solid #e2e8f0;
      border-radius: 6px;
      padding: 14px 16px;
      margin-bottom: 16px;
    }
    .order-info-box h4 {
      color: #0f172a;
      font-size: 0.8125rem;
      font-weight: 600;
      text-transform: uppercase;
      letter-spacing: 0.03em;
      margin-bottom: 10px;
    }
    .info-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 6px 16px;
      font-size: 0.875rem;
      color: #334155;
    }
    .info-label { font-weight: 600; color: #0f172a; }
  `]
})
export class ResultEntryComponent implements OnInit {
  pendingOrders: TestOrder[] = [];
  completedResults: TestResult[] = [];
  selectedOrder: TestOrder | null = null;
  newResult: Partial<TestResult> = {};
  submitting = false;
  loadingResults = false;
  downloadingId: number | null = null;
  successMsg = '';
  errorMsg = '';

  constructor(private api: PathologyApiService) {}

  ngOnInit() {
    this.loadPendingOrders();
    this.loadCompletedResults();
  }

  loadPendingOrders() {
    this.api.getAllOrders().subscribe({
      next: (orders) => {
        this.pendingOrders = orders.filter(o => o.status === 'PENDING');
      }
    });
  }

  loadCompletedResults() {
    this.loadingResults = true;
    this.api.getAllCompletedResults().subscribe({
      next: (data) => { this.completedResults = data; this.loadingResults = false; },
      error: () => { this.loadingResults = false; }
    });
  }

  onOrderSelect() {
    if (this.newResult.orderId) {
      this.selectedOrder = this.pendingOrders.find(o => o.id === Number(this.newResult.orderId)) || null;
    } else {
      this.selectedOrder = null;
    }
  }

  submitResult(form: NgForm) {
    if (form.invalid) { form.form.markAllAsTouched(); return; }
    this.submitting = true;
    this.clearMessages();
    this.api.enterResult(this.newResult as TestResult).subscribe({
      next: (created) => {
        this.successMsg = `Result entered for order ${created.orderNumber}. Status: Completed`;
        this.newResult = {};
        this.selectedOrder = null;
        form.resetForm();
        this.submitting = false;
        this.loadPendingOrders();
        this.loadCompletedResults();
        setTimeout(() => this.successMsg = '', 5000);
      },
      error: (err) => {
        this.errorMsg = err.error?.error || 'Failed to enter result.';
        this.submitting = false;
        setTimeout(() => this.errorMsg = '', 5000);
      }
    });
  }

  downloadPdf(orderId: number) {
    this.downloadingId = orderId;
    this.api.downloadReport(orderId).subscribe({
      next: (blob) => {
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `report-order-${orderId}.pdf`;
        a.click();
        window.URL.revokeObjectURL(url);
        this.downloadingId = null;
      },
      error: () => {
        this.errorMsg = 'Failed to download PDF report.';
        this.downloadingId = null;
        setTimeout(() => this.errorMsg = '', 4000);
      }
    });
  }

  resetForm(form: NgForm) {
    this.newResult = {};
    this.selectedOrder = null;
    form.resetForm();
    this.clearMessages();
  }

  clearMessages() { this.successMsg = ''; this.errorMsg = ''; }
}
