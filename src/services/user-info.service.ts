import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';


@Injectable({
  providedIn: 'root'
})
export class UserInfoService {
  private apiUrl = 'https://localhost:44349/api/user'; // Replace with your API URL
  
  constructor(private http: HttpClient) {}
  
  GetUserDetails(): Observable<any[]> {
    return this.http.get<any[]>(this.apiUrl);
  }
  saveUserDetails(userData:any):Observable<any[]> {
    return this.http.post<any>(this.apiUrl, userData);
  }
}
