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
  name: string = '';
  ContactNumber: string = '';
  email: string = '';
  message: string = '';

  constructor(public userInfoService: UserInfoService) {}

  saveContactUs() {
    const subject = encodeURIComponent(`Portfolio enquiry from ${this.name}`);
    const body = encodeURIComponent(
      `Name: ${this.name}\nPhone: ${this.ContactNumber}\nEmail: ${this.email}\n\n${this.message}`
    );
    window.location.href = `mailto:mansingh.yadav88@yahoo.com?subject=${subject}&body=${body}`;
  }
}
