import { Component } from '@angular/core';
import {UserInfoService} from '../../../services/user-info.service';
import { CommonModule } from '@angular/common';
import { HttpClientModule } from '@angular/common/http';
import { FormsModule } from '@angular/forms'; 
import { ChatComponent } from '../chat/chat.component';

@Component({
  selector: 'app-contact-me',
  standalone: true,
  imports: [ CommonModule, HttpClientModule,FormsModule, ChatComponent],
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
  submissionSuccess = false;
  submissionError = '';

  constructor(public userInfoService: UserInfoService){
    this.userInfoService.GetUserDetails().subscribe((data:any) => {
      this.users = data;
    });
  }

  ngOninit(){

  }
  saveContactUs(){
    this.submissionSuccess = false;
    this.submissionError = '';
    if (![this.name, this.ContactNumber, this.email, this.message].every(value => value.trim())) {
      this.submissionError = 'Please complete all fields before sending.';
      return;
    }

    let formData = {
      name: this.name,
      ContactNumber: this.ContactNumber,
      email: this.email,
      message: this.message
    };
    this.userInfoService.saveUserDetails(formData).subscribe((response:any) => {
      console.log('Form submitted successfully', response);
      this.name = '';
      this.ContactNumber = '';
      this.email = '';
      this.message = '';
      this.submissionSuccess = true;
    })
  }
}