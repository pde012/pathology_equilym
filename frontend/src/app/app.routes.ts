import { Routes } from '@angular/router';
import { TestMasterComponent } from './components/test-master/test-master.component';
import { TestOrderComponent } from './components/test-order/test-order.component';
import { ResultEntryComponent } from './components/result-entry/result-entry.component';

export const routes: Routes = [
  { path: '', redirectTo: 'test-master', pathMatch: 'full' },
  { path: 'test-master', component: TestMasterComponent },
  { path: 'test-order', component: TestOrderComponent },
  { path: 'result-entry', component: ResultEntryComponent },
  { path: '**', redirectTo: 'test-master' }
];
