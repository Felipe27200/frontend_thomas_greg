import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';

import { CardModule } from 'primeng/card';
import { TableModule } from 'primeng/table';
import { IconField } from 'primeng/iconfield';
import { InputText } from 'primeng/inputtext';
import { InputIcon } from 'primeng/inputicon'; 
import { ButtonModule } from 'primeng/button';

import { UserService } from '@services/user.service';
import { CommonResponseService } from '@services/common-response.service';
import { MessageService } from 'primeng/api';

@Component({
  selector: 'app-admin-list',
  imports: [
    CardModule,
    TableModule,
    IconField,
    InputIcon,
    InputText,
    ButtonModule
  ],
  templateUrl: './admin-list.component.html',
  styleUrl: './admin-list.component.css',
  providers: [MessageService]
})
export class AdminListComponent {
  private userService: UserService = inject(UserService);
  private router: Router = inject(Router);
  private responseService: CommonResponseService = inject(CommonResponseService);
  private messageService: MessageService = inject(MessageService);

  userList: any[] = [];

  ngOnInit(): void {
    this.userService.getUsers()
      .subscribe({
        next: (response: any) => {
          this.userList = response;
        },
        error: (error) => {
          this.messageService.addAll(this.responseService.setToastErrorMessage(error));
        }
      });
  }

  editUser(id: number)
  {
    if (id <= 0)
      return;

    this.router.navigate(["admin/", id]);
  }

  changePassword(id: number)
  {
    this.router.navigate(['admin/change-password', id]);
  }
}
