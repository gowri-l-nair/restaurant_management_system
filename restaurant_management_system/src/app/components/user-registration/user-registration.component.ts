import { Component } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-user-registration',
  imports: [ReactiveFormsModule],
  templateUrl: './user-registration.component.html',
  styleUrl: './user-registration.component.scss'
})
export class UserRegistrationComponent {
  

  constructor(
    private routes: ActivatedRoute,
    private router: Router
  ) {}

  submitError: boolean = false;
  usernameError: any = '';
  phoneNoError: any = '';
  emailError: any = '';

  registerForm = new FormGroup( {

    phone: new FormControl('',
                           [
                              Validators.required,
                              Validators.pattern(/^(?:\+91|0)?[6-9]\d{9}$/)
                           ]
                          ),

    username: new FormControl('',   
                              [ 
                                Validators.required
                              ] 
                            ),

    email: new FormControl('', 
                              [
                                Validators.required,
                                Validators.pattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/)
                              ]
                            )
  } );

  
  checkForErrors() {

    let phoneControl = this.registerForm.get('phone');
    let usernameControl = this.registerForm.get('username');
    let emailControl = this.registerForm.get('email');

    this.usernameError = '';
    this.phoneNoError = '';
    this.emailError = '';

    if( phoneControl?.hasError('required') ) {
      this.phoneNoError = "Phone number is required"
    }

    else if( phoneControl?.hasError('pattern') ) {
      this.phoneNoError = "Invalid phone number"
    }

    if( usernameControl?.hasError('required') ) {
      this.usernameError = "Username is required"
    }


    if( emailControl?.hasError('required') ) {
      this.phoneNoError = "Phone number is required"
    }

    else if( emailControl?.hasError('pattern') ) {
      this.phoneNoError = "Invalid phone number"
    }


    this.submitError = !!( usernameControl?.errors || phoneControl?.errors || emailControl?.errors );

  }



  register() {

    this.checkForErrors();

    if( this.registerForm?.valid ) {

      console.log("Login Successfull");
      this.router.navigate( ['../profile'], { relativeTo: this.routes } );
      
    }
    else {

      console.log("Invalid login credentials");
       this.submitError = true;

    }

  }


}
