import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { validate } from '@angular/forms/signals';
import { ProductService } from '../../Services/product-service';
import { productDataModel } from '../DataModels/productDataModel';

@Component({
  selector: 'app-add-product-form',
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './add-product-form.html',
  styleUrl: './add-product-form.css',
})
export class AddProductForm {
  addedData: productDataModel = {
    title: '',
    description: '',
    category: '',
    condition: '',
    pricePerDay: 0,
    location: '',
  };

  productForm: FormGroup;

  constructor(
    private fb: FormBuilder,
    private ps: ProductService,
  ) {
    this.productForm = this.fb.group({
      productName: ['', [Validators.required]],
      productDiscription: ['', [Validators.required, Validators.minLength(15)]],
      productCategory: ['', [Validators.required, Validators.minLength(3)]],
      productCondition: ['', [Validators.required]],
      productPrice: ['', [Validators.required]],
      location: ['', [Validators.required]],
    });
  }

  onSubmit() {
    if (this.productForm.valid) {
      console.log(this.productForm);
      this.addedData.title = this.productForm.value.productName;
      this.addedData.description = this.productForm.value.productDiscription;
      this.addedData.category = this.productForm.value.productCategory;
      this.addedData.condition = this.productForm.value.productCondition;
      this.addedData.pricePerDay = this.productForm.value.productPrice;
      this.addedData.location = this.productForm.value.location;
      console.log(this.addedData);
      this.ps.addProducts(this.addedData);
    } else {
      console.log('Somethig went Wrong');
    }
  }

  onClear() {
    this.productForm.reset();
  }
}
