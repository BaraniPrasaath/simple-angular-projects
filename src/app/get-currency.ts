import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class GetCurrency {
  apiURL = "https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd";

  constructor(private http: HttpClient){}

  getValue(){
    return this.http.get(this.apiURL); 
  }
}
