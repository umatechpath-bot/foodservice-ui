import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { FoodItemComponent } from './food-item/food-item.component';


const routes: Routes = [
  { path: 'food-item', component: FoodItemComponent }, // ✅ Required route
  { path: '', redirectTo: '/home', pathMatch: 'full' }, // Optional default
  { path: '**', redirectTo: '/home' } // Optional wildcard route
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule {

 }
