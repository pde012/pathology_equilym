import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { TestMaster, TestOrder, TestResult } from '../models/pathology.models';

@Injectable({ providedIn: 'root' })
export class PathologyApiService {
  private baseUrl = 'http://localhost:8080/api';

  constructor(private http: HttpClient) {}

  // ─── Test Master ───────────────────────────────────
  createTest(test: TestMaster): Observable<TestMaster> {
    return this.http.post<TestMaster>(`${this.baseUrl}/tests`, test);
  }

  getAllTests(): Observable<TestMaster[]> {
    return this.http.get<TestMaster[]>(`${this.baseUrl}/tests`);
  }

  searchTests(name: string): Observable<TestMaster[]> {
    const params = new HttpParams().set('name', name);
    return this.http.get<TestMaster[]>(`${this.baseUrl}/tests/search`, { params });
  }

  // ─── Test Orders ───────────────────────────────────
  createOrder(order: TestOrder): Observable<TestOrder> {
    return this.http.post<TestOrder>(`${this.baseUrl}/orders`, order);
  }

  getTodaysOrders(): Observable<TestOrder[]> {
    return this.http.get<TestOrder[]>(`${this.baseUrl}/orders/today`);
  }

  getAllOrders(): Observable<TestOrder[]> {
    return this.http.get<TestOrder[]>(`${this.baseUrl}/orders`);
  }

  getOrderById(id: number): Observable<TestOrder> {
    return this.http.get<TestOrder>(`${this.baseUrl}/orders/${id}`);
  }

  // ─── Test Results ──────────────────────────────────
  enterResult(result: TestResult): Observable<TestResult> {
    return this.http.post<TestResult>(`${this.baseUrl}/results`, result);
  }

  getResultByOrderId(orderId: number): Observable<TestResult> {
    return this.http.get<TestResult>(`${this.baseUrl}/results/order/${orderId}`);
  }

  getAllCompletedResults(): Observable<TestResult[]> {
    return this.http.get<TestResult[]>(`${this.baseUrl}/results/completed`);
  }

  // ─── PDF Report ────────────────────────────────────
  downloadReport(orderId: number): Observable<Blob> {
    return this.http.get(`${this.baseUrl}/report/pdf/${orderId}`, { responseType: 'blob' });
  }
}
