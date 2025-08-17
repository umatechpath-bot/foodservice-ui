import { Component } from '@angular/core';
import { MatTableDataSource } from '@angular/material/table';
import { FoodItemService } from '../service/food-item.service';
import { FoodItem } from '../models/food-item';

@Component({
  selector: 'app-food-item',
  templateUrl: './food-item.component.html',
  styleUrls: ['./food-item.component.scss']
})
export class FoodItemComponent {
items: MatTableDataSource<FoodItem>; // data source for the table
  displayedColumns: string[] = ['name']; // add more column keys here

  constructor(private foodItemService: FoodItemService) {
    this.items = new MatTableDataSource<FoodItem>([]);
  }

  ngOnInit(): void {
    this.foodItemService.getAll().subscribe(data => {
      this.items.data = data;
    });
  }

  
}
