import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-counter',
  imports: [],
  templateUrl: './counter.html',
  styleUrl: './counter.css',
})
export class Counter {
  count = signal(0)

  // onIncrement(){
  //   this.count.update((val)=> val+1)
  // }

  // onDecrement(){
  //   this.count.update((val)=> val-1)
  // }

  // onReset(){
  //   this.count.set(0)
  // }

  onClick(value:string){
    if(value === "add")
    {
      this.count.update((val)=> val+1)
    }
    else if(value === "sub")
    {
      if((this.count()) > 0)
      {
        this.count.update((val)=> val-1)
      }
    }
    else
    {
      this.count.set(0)
    }
  }
}
