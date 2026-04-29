import { CurrencyPipe } from '@angular/common';
import { Component, Input } from '@angular/core';
import { productDataModel } from '../DataModels/productDataModel';

@Component({
  selector: 'app-product-card',
  imports: [CurrencyPipe],
  templateUrl: './product-card.html',
  styleUrl: './product-card.css',
})
export class ProductCard {
  @Input() product!:productDataModel;
}
