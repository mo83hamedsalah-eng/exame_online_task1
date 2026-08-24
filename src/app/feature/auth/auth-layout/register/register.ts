import { Component, Inject, OnInit } from '@angular/core';
import {  AbstractControl,FormControl, FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { InputComponent } from "../../../../shared/components/input-component/input-component";
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-register',
  imports: [ReactiveFormsModule, InputComponent,RouterLink],
  templateUrl: './register.html',
  styleUrl: './register.css',
})
export class Register implements OnInit {

currentStep:number = 1;
registerForm!:FormGroup;


  nextStep() {
    if (this.currentStep < 4) {
      this.currentStep++;
    }
  }

  previousStep() {
    if (this.currentStep > 1) {
      this.currentStep--;
    }
  }

  ngOnInit(): void {
  this.initForm();
  }


  initForm(){
     this.registerForm=new FormGroup({
   username :new FormControl(null,[Validators.required,Validators.pattern(/^[a-zA-Z][a-zA-Z0-9]*$/)]),
   password:new FormControl(null,[Validators.required,Validators.pattern(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/)]), 
   
   confirmPassword:new FormControl(null,[Validators.required,Validators.pattern(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/)]),
   email:new FormControl(null,[Validators.required,Validators.email]),
  //  code: new FormControl(null, [
  //     Validators.required,
  //     Validators.pattern(/^\d{6}$/)
  //   ]),

   firstName:new FormControl(null,[Validators.required,Validators.minLength(3),Validators.maxLength(20)]),
   lastName:new FormControl(null,[Validators.required,Validators.minLength(3),Validators.maxLength(20)]),
   phone :new FormControl(null,[Validators.required,Validators.pattern(/^01[0125][0-9]{8}$/)])
  },{validators:this.confirmePassword}) 







}

submitForm(){
    if(this.registerForm.valid){
      console.log(this.registerForm.value)
    }
  }

confirmePassword(group:AbstractControl){

 
  let password=group.get('password')?.value
  let confirmPassword=group.get('confirmPassword')?.value
  if(password===confirmPassword){
    return null;
  }else{
   group.get('confirmPassword')?.setErrors({mismatch:true})

    return {mismatch:true}
  }
}








}











     
    
  
  


