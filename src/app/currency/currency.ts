import { Component } from '@angular/core';
import { GetCurrency } from '../get-currency';

@Component({
  selector: 'app-currency',
  imports: [],
  templateUrl: './currency.html',
  styleUrl: './currency.css',
})
export class Currency {

  response:any[]=[];
  clicked:boolean = false

  constructor(private getCurrency:GetCurrency){}

  ngOnInit(){
    this.getCurrency.getValue().subscribe((data:any)=>{
      this.response = data;
      console.log(this.response);
    })
  }

  
  onClick(){
    this.clicked = true;
  }
}
