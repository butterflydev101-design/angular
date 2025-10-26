import { Injectable } from '@angular/core';
import { HttpClient ,HttpHeaders} from '@angular/common/http';
import { Observable } from 'rxjs';
import { User, UserDto } from './app.UserProfile';

@Injectable({
  providedIn: 'root',
})
export class UserService {

  private apiUrl = 'http://localhost:2002/api/userCreate';
  private readUrl = 'http://localhost:2002/api/userRead';
  private deleteUrl = 'http://localhost:2002/api/userDelete';

  constructor(private http: HttpClient) {}


  createUser(user: User) : Observable<any> {
    const headers = new HttpHeaders({
      'Content-Type': 'application/json',
    });

    return this.http.post(this.apiUrl, user,{headers });
  }

  getUsers(): Observable<UserDto> {
    return this.http.get<UserDto>(this.readUrl);
  }

   deleteUser(id:string | undefined): Observable<any> {
    console.log(id)
    return this.http.delete(`${this.deleteUrl}/${id}`);
   }
}
