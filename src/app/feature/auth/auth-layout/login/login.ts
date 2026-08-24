import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { InputComponent } from "../../../../shared/components/input-component/input-component";
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule, InputComponent,RouterLink],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login implements OnInit{

  loginForm!:FormGroup
  ngOnInit(): void {
  this.initForm()
  }
  initForm(){
  this.loginForm=new FormGroup({
 
  username:new FormControl(null,[Validators.required,Validators.pattern(/^[a-zA-Z][a-zA-Z0-9]*$/)]),
  password:new FormControl(null,[Validators.required,Validators.pattern(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/)]),
  })
  }

  submitForm(){
    if(this.loginForm.valid){
      console.log(this.loginForm.value)
    }

  }

}
