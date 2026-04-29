import { CommonModule, CurrencyPipe } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-read-input',
  imports: [CommonModule],
  templateUrl: './read-input.html',
  styleUrl: './read-input.css',
})
export class ReadInput {
  Name:string = "";
  Email:string = "";
  Age:number = 0;
  Salary:number = 0;

  name = "barani prasaath";
  today = new Date();
  price = 50000;
  value = 6/10;

  input:string="";

  onType(e:any){
    this.Name = e.target.value;
  }

  onChange(e:any){
    this.input = e.target.value
  }

  onClickNormal(){
    this.Email = this.input;
  }

  onClickDiff(val:number)
  {
    this.Age = val;
  }
}
