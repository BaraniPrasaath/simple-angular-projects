import { Component } from '@angular/core';

@Component({
  selector: 'app-events',
  imports: [],
  templateUrl: './events.html',
  styleUrl: './events.css',
})
export class Events {
  onClick()
  {
    console.log("button clicked!")
  }

  onTyping(e:any){
    console.log(e.target.value)
  }

  onKeyEvent(e:any){
    console.log(e.key)
  }

  onHover(){
    console.log("mouse enter")
  }

  onLeave(){
    console.log("mouse leave")
  }

  onFocus(){
    console.log("focused")
  }

  onBlur(){
    console.log("Blured")
  }
}
