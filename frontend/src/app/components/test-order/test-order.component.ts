import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, NgForm } from '@angular/forms';
import { PathologyApiService } from '../../services/pathology-api.service';
import { TestOrder, TestMaster } from '../../models/pathology.models';

@Component({
  selector: 'app-test-order',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="container">

      <div class="page-header">
        <h2>🧾 Test Orders</h2>
        <p class="subtitle">Create lab test orders for patients and view today's orders.</p>
      </div>

      <div *ngIf="successMsg" class="alert alert-success">✅ {{ successMsg }}</div>
      <div *ngIf="errorMsg" class="alert alert-error">❌ {{ errorMsg }}</div>

      <!-- Create Order Form -->
      <div class="card">
        <div class="card-title">➕ New Test Order</div>
        <form #orderForm="ngForm" (ngSubmit)="submitOrder(orderForm)">
          <div class="form-grid">
            <div class="form-group">
              <label>Patient Name *</label>
              <input type="text" name="patientName" [(ngModel)]="newOrder.patientName"
                     required #patientName="ngModel"
                     placeholder="e.g. Rajesh Kumar">
              <div *ngIf="patientName.invalid && patientName.touched" class="error-msg">
                Patient name is required.
              </div>
            </div>

            <div class="form-group">
              <label>Phone Number *</label>
              <input type="text" name="phone" [(ngModel)]="newOrder.phone"
                     required pattern="[0-9]{10}" #phone="ngModel"
                     placeholder="e.g. 9876543210">
              <div *ngIf="phone.invalid && phone.touched" class="error-msg">
                Valid 10-digit phone is required.
              </div>
            </div>

            <div class="form-group" style="grid-column: 1 / -1">
              <label>Select Test *</label>
              <select name="testId" [(ngModel)]="newOrder.testId" required #testId="ngModel">
                <option [value]="undefined">-- Select a Test --</option>
                <option *ngFor="let t of availableTests" [value]="t.id">
                  {{ t.testName }} ({{ t.testCode }}) — ₹{{ t.price }}
                </option>
              </select>
              <div *ngIf="testId.invalid && testId.touched" class="error-msg">
                Please select a test.
              </div>
            </div>
          </div>

          <div class="section-actions">
            <button type="submit" class="btn btn-primary" [disabled]="submitting">
              <span *ngIf="submitting" class="spinner"></span>
              {{ submitting ? 'Creating...' : '📝 Create Order' }}
            </button>
            <button type="button" class="btn btn-secondary" (click)="resetForm(orderForm)">
              🔄 Reset
            </button>
          </div>
        </form>
      </div>

      <!-- Orders List -->
      <div class="card">
        <div class="card-title-row">
          <span class="card-title">📅 Orders List</span>
          <div class="toggle-buttons">
            <button class="btn" [class.btn-primary]="viewMode === 'today'"
                    [class.btn-secondary]="viewMode !== 'today'"
                    (click)="switchView('today')">Today</button>
            <button class="btn" [class.btn-primary]="viewMode === 'all'"
                    [class.btn-secondary]="viewMode !== 'all'"
                    (click)="switchView('all')">All Orders</button>
          </div>
        </div>

        <div *ngIf="loadingOrders" class="empty-state">
          <p>Loading orders...</p>
        </div>

        <div *ngIf="!loadingOrders">
          <div *ngIf="orders.length === 0" class="empty-state">
            <div class="icon">📋</div>
            <p>No orders found for {{ viewMode === 'today' ? 'today' : 'all time' }}.</p>
          </div>

          <div *ngIf="orders.length > 0" class="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>Order No.</th>
                  <th>Patient</th>
                  <th>Phone</th>
                  <th>Test</th>
                  <th>Sample</th>
                  <th>Date</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                <tr *ngFor="let o of orders">
                  <td><strong>{{ o.orderNumber }}</strong></td>
                  <td>{{ o.patientName }}</td>
                  <td>{{ o.phone }}</td>
                  <td>{{ o.testName }}</td>
                  <td>{{ o.sampleType }}</td>
                  <td>{{ o.orderDate }}</td>
                  <td>
                    <span class="badge" [class.badge-pending]="o.status === 'PENDING'"
                          [class.badge-completed]="o.status === 'COMPLETED'">
                      {{ o.status }}
                    </span>
                  </td>
                </tr>
              </tbody>
            </table>
            <p class="count-label">Total: {{ orders.length }} order(s)</p>
          </div>
        </div>
      </div>

    </div>
  `,
  styles: [`
    .page-header { margin-bottom: 20px; }
    .page-header h2 { font-size: 1.8rem; color: #1a5276; }
    .subtitle { color: #7f8c8d; margin-top: 4px; }
    .card-title-row {
      display: flex;
      align-items: center;
      justify-content: space-between;
      margin-bottom: 20px;
    }
    .toggle-buttons { display: flex; gap: 8px; }
    .count-label {
      text-align: right;
      color: #95a5a6;
      font-size: 0.85rem;
      margin-top: 10px;
    }
  `]
})
export class TestOrderComponent implements OnInit {
  orders: TestOrder[] = [];
  availableTests: TestMaster[] = [];
  newOrder: Partial<TestOrder> = {};
  viewMode: 'today' | 'all' = 'today';
  submitting = false;
  loadingOrders = false;
  successMsg = '';
  errorMsg = '';

  constructor(private api: PathologyApiService) {}

  ngOnInit() {
    this.api.getAllTests().subscribe({ next: (t) => this.availableTests = t });
    this.loadOrders();
  }

  loadOrders() {
    this.loadingOrders = true;
    const obs = this.viewMode === 'today' ? this.api.getTodaysOrders() : this.api.getAllOrders();
    obs.subscribe({
      next: (data) => { this.orders = data; this.loadingOrders = false; },
      error: () => { this.loadingOrders = false; }
    });
  }

  switchView(mode: 'today' | 'all') {
    this.viewMode = mode;
    this.loadOrders();
  }

  submitOrder(form: NgForm) {
    if (form.invalid) { form.form.markAllAsTouched(); return; }
    this.submitting = true;
    this.clearMessages();
    this.api.createOrder(this.newOrder as TestOrder).subscribe({
      next: (created) => {
        this.successMsg = `Order ${created.orderNumber} created for ${created.patientName}!`;
        this.newOrder = {};
        form.resetForm();
        this.submitting = false;
        this.loadOrders();
        setTimeout(() => this.successMsg = '', 5000);
      },
      error: (err) => {
        this.errorMsg = err.error?.error || 'Failed to create order.';
        this.submitting = false;
        setTimeout(() => this.errorMsg = '', 5000);
      }
    });
  }

  resetForm(form: NgForm) {
    this.newOrder = {};
    form.resetForm();
    this.clearMessages();
  }

  clearMessages() { this.successMsg = ''; this.errorMsg = ''; }
}
