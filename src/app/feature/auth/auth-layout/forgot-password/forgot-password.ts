import { Component, OnInit } from '@angular/core';
import { AbstractControl, FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { InputComponent } from "../../../../shared/components/input-component/input-component";

@Component({
  selector: 'app-forgot-password',
  imports: [ReactiveFormsModule, RouterLink, InputComponent],
  templateUrl: './forgot-password.html',
  styleUrl: './forgot-password.css',
})
export class ForgotPassword implements OnInit {



currentStep:number = 1;
forgotPasswordForm!:FormGroup;


  nextStep() {
    if (this.currentStep < 3) {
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
     this.forgotPasswordForm=new FormGroup({
   
   password:new FormControl(null,[Validators.required,Validators.pattern(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/)]), 
   
   confirmPassword:new FormControl(null,[Validators.required,Validators.pattern(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/)]),
   email:new FormControl(null,[Validators.required,Validators.email]),

   redirectUrl:new FormControl(null,[Validators.required])
   
  },{validators:this.confirmePassword}) 







}

submitForm(){
    if(this.forgotPasswordForm.valid){
      console.log(this.forgotPasswordForm.value)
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
