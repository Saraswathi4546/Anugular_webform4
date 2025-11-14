import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent 
{
  title = 'WebApp4';

  //======================= Data Binding ===============================
     
  //=----------- string interpolation --------------------

 //--======== ex-1====================
   tip:string ="demo"
   x=1;
   fun1()
   {
  return this.x
  }

  //-============ ex-2 -==================-
 name:string="Anusha";
 city="Hyderabad";

  //=========== ex-3 ==============
 path:string="../assets/balloons.png";

 //=========== ex-5 -======================

  std_name:string="Prasthanth";

 //=========== ex-6,7 ====================
 d:any=new Date().toLocaleDateString();
 timeid=setInterval(()=>{this.d=new Date().toLocaleTimeString();},1000)

  //============= Peoperty Binding  ==================
  //============ ex-1 =================

  isdisabled:boolean=false;

 //============ ex-3 ===================
 img_path:string="../assets/balloons.png";
 
  //============ class binding -================

  isactive:boolean=false 

 //============= ex-2 ======================
 is_active:boolean=false;
 applyC1:boolean=false;

 //============== Style Binding =======================

 cvar:string="gray";

 //============== ex-2 ===============================

 mystyle:object={
  color:'white',
  background:'gray',
  border:'5px solid blue'
 }

 //================= EVENT BINDING =====================

 counter:number=0;

 fun_name()
 {
  this.counter +=1;
 }
 fun_name2()
 {
  this.counter-=1;
 }

 //==================== Directives -================

 //------------------ ex-1 -------(using if )-----------------

 show=true;   //display on browser    //false-- not display on browser

 //------------ex-2 ------------(Template Reference Variable)------------
       data="Home tour"

 //============ ex-3 =========== if then else =================

 sname ="Raining"

 //============= PIPES =============

}


//-============= creating class and object ======================

//====================  ex-1 -============================

// class Person {
//   name:string=" ";
// }
// const person= new Person()
// person.name="Anusha is my best friend";
// // console.log(person.name)

//---============= ex- 2 -=======================-

// class School
// {
//   private name:string   //variable declaration 
//   public constructor(name:string)  // constructor with 1 parameter
//   {
//     this.name=name;
//   }
//   public getName():string{   //method creation
//     return this.name
//   }
// }

// const schl= new School("i am going to school") //values invoked at obj creation only
// let res=schl.getName() // calling the method and storing in 1 variable 
// console.log(res);   // display the variable in console line



