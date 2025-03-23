import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { DashboardComponent } from './widgets/dashboard/dashboard.component';
import { LayoutComponent } from './layout/layout.component';
import { BodyComponent } from './layout/main/body/body.component';
import { authentificationGuard } from '../module-auth/guards/authentification.guard';

const routes: Routes = [
  // { path: 'dashboard', component: DashboardComponent },
  {
    path: '',
    component: LayoutComponent, // Assure-toi que c'est bien le bon layout
    children: [
      { path: 'dashboard', component: DashboardComponent, canActivate: [authentificationGuard] },
    ]
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class ModuleAdminRoutingModule { }
