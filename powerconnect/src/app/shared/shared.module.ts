import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NavbarComponent } from './navbar/navbar.component';
import { SidebarComponent } from './sidebar/sidebar.component';
import { ToastComponent } from './toast/toast.component';



@NgModule({
  declarations: [
    NavbarComponent,
    SidebarComponent,
    ToastComponent
  ],
  imports: [
    CommonModule
  ]
})
export class SharedModule { }
