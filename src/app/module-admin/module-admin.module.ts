import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { ModuleAdminRoutingModule } from './module-admin-routing.module';

import { LayoutComponent } from './layout/layout.component';
import { MainComponent } from './layout/main/main.component';
import { SidebarComponent } from './layout/sidebar/sidebar.component';
import { BodyComponent } from './layout/main/body/body.component';
import { FooterComponent } from './layout/main/footer/footer.component';
import { HeaderComponent } from './layout/main/header/header.component';
import { DashboardComponent } from './widgets/dashboard/dashboard.component';



@NgModule({
  declarations: [
    LayoutComponent,
    MainComponent,
    SidebarComponent,
    HeaderComponent,
    BodyComponent,
    FooterComponent,
    DashboardComponent,
  ],
  imports: [
    CommonModule,
    ModuleAdminRoutingModule
  ]
})
export class ModuleAdminModule { }
