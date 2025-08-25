import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { Expense } from './components/employee/expense/expense';
import { Dashboard } from './components/employee/dashboard/dashboard';
import { Emptrack } from './components/employee/emptrack/emptrack';
import { Empbooking } from './components/employee/empbooking/empbooking';
import { Login } from './components/login/login';

const routes: Routes = [
   { path: '', component:Login},
  { path: 'employee/expense', component:Expense},
  { path: 'employee/dashboard', component:Dashboard},
  { path: 'employee/emptrack', component:Emptrack},
  { path: 'employee/empbooking', component:Empbooking}
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
