import { Component } from '@angular/core';
// import { RouterOutlet } from '@angular/router';
import {UserInfoService} from '../services/user-info.service';
import { CommonModule } from '@angular/common';
import { HttpClientModule } from '@angular/common/http'; // Import HttpClientModule here

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [HttpClientModule,CommonModule],  // Make sure HttpClientModule is included in the imports
  providers: [UserInfoService], 
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})

export class AppComponent {
  title = 'myPortfolioApp';
  users:{}=[];

  constructor(public userInfoService: UserInfoService){
    this.userInfoService.GetUserDetails().subscribe((data:any) => {
      this.users = data;
    });
  }

  ngOninit(){

  }
}
