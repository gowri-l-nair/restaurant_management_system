import { Component } from '@angular/core';
import { FormControl, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss'
})


export class LoginComponent {

  constructor(
    private routes: ActivatedRoute,
    private router: Router
  ) {}

  loginError: boolean = false;
  usernameError: any = '';
  passwordError: any = '';

  loginForm = new FormGroup( {

    username: new FormControl('',   
                              [ 
                                Validators.required, 
                                Validators.pattern(/^([a-zA-Z0-9._-]{3,20}|[a-zA-Z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,4})$/) 
                              ] 
                            ),

    password: new FormControl('', 
                              [
                                Validators.required,
                                Validators.pattern(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*(),.?":{}|<>])[A-Za-z\d!@#$%^&*(),.?":{}|<>]{8,16}$/)
                              ]
                            )
  } );

  
  checkForErrors() {

    let usernameControl = this.loginForm.get('username');
    let passwordControl = this.loginForm.get('password');

    this.usernameError = '';
    this.passwordError = '';

    if( usernameControl?.hasError('required') ) {
      this.usernameError = "Username is required"
    }

    else if( usernameControl?.hasError('pattern') ) {
      this.usernameError = "The email id provided is invalid"
    }

    if( passwordControl?.hasError('required') ) {
      this.passwordError = "Password is required"
    }

    else if( passwordControl?.hasError('pattern') ) {
      this.passwordError = "The password provided is invalid"
    }


    this.loginError = !!( usernameControl?.errors || passwordControl?.errors );

  }



  login() {

    this.checkForErrors();

    if( this.loginForm?.valid ) {

      console.log("Login Successfull");
      this.router.navigate( ['../profile'], { relativeTo: this.routes } );
      
    }
    else {

      console.log("Invalid login credentials");
       this.loginError = true;

    }

  }
}
