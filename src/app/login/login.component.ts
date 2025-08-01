import { Component, inject } from '@angular/core';
import { FormBuilder, Validators, ReactiveFormsModule } from '@angular/forms';

import { ActivatedRoute, Router } from '@angular/router';
import { LocalStorageService } from '@services/local-storage.service';
import { UserService } from '@services/user.service';

import { Button } from 'primeng/button';
import { CardModule } from 'primeng/card';
import { InputText } from 'primeng/inputtext';
import { MessageModule } from 'primeng/message';

@Component({
  selector: 'app-login',
  imports: [
    ReactiveFormsModule,
    Button,
    CardModule,
    InputText,
    MessageModule
  ],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent {
  private fb: FormBuilder = inject(FormBuilder);
  private userService: UserService = inject(UserService);
  private localStorageService: LocalStorageService = inject(LocalStorageService);
  private route: ActivatedRoute = inject(ActivatedRoute);
  private router: Router = inject(Router);

  loginForm = this.fb.group({
    username: ['', Validators.required],
    password: ['', Validators.required],
  });

  errors: any[] = [];
  messageSignup!: string;


  ngOnInit(): void {
    this.userService.ok()
      .subscribe({
        next: (response) => {
          console.log(response)
        }
      });
    this.route.queryParams
      .subscribe(params => {
        let message = params['message'];

        if (message === undefined || message === null || message === '' || message.lenght <= 0)
          return;

        this.messageSignup = message;
      });
  }

  onSubmit()
  {
    this.errors = [];

    if (!this.loginForm.valid)
      return;

    let formData: any = {
      username: this.loginForm.value.username,
      password: this.loginForm.value.password,
    };

    this.userService.login(formData)
      .subscribe({
        next: (response) => {    
            this.localStorageService.setItem('Bearer-token', response.body);

            console.log(response);

            // this.router.navigate(['/accounts']);
        },
        error: (e) => {
          if (e.error.hasOwnProperty("errors"))
            this.errors = e.error.errors;
          else
            this.errors.push(e.error.message);
        }
      });
  }

  get username() { return this.loginForm.controls.username }
  get password() { return this.loginForm.controls.password }
}
