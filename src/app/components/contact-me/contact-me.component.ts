import { Component } from '@angular/core';
import {UserInfoService} from '../../../services/user-info.service';
import { CommonModule } from '@angular/common';
import { HttpClientModule } from '@angular/common/http';
import { FormsModule } from '@angular/forms'; 

@Component({
  selector: 'app-contact-me',
  standalone: true,
  imports: [ CommonModule, HttpClientModule,FormsModule],
  providers: [UserInfoService], 
  templateUrl: './contact-me.component.html',
  styleUrl: './contact-me.component.css'
})
export class ContactMeComponent {
  users:{}=[];
  name: string = '';
  ContactNumber: string = '';
  email: string = '';
  message: string = '';

  constructor(public userInfoService: UserInfoService){
    this.userInfoService.GetUserDetails().subscribe((data:any) => {
      this.users = data;
    });
  }

  ngOninit(){

  }
  saveContactUs(){
    let formData = {
      name: this.name,
      ContactNumber: this.ContactNumber,
      email: this.email,
      message: this.message
    };
    this.userInfoService.saveUserDetails(formData).subscribe((response:any) => {
      console.log('Form submitted successfully', response);
    })
  }
}
