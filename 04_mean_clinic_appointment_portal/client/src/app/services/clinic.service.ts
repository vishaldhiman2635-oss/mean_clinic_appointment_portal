import { Injectable, inject } from "@angular/core";
import { HttpClient } from "@angular/common/http";
import { Observable } from "rxjs";

@Injectable({ providedIn: "root" })
export class ClinicService {
  private http = inject(HttpClient);
  private baseUrl = "http://localhost:5010/api";

  login(email: string, password: string): Observable<any> {
    return this.http.post(`${this.baseUrl}/auth/login`, { email, password });
  }

  getDoctors(): Observable<any[]> {
    return this.http.get<any[]>(`${this.baseUrl}/auth/doctors`);
  }

  getAppointments(): Observable<any[]> {
    return this.http.get<any[]>(`${this.baseUrl}/appointments`);
  }

  bookAppointment(payload: { doctorId: string; slotStart: string; reason: string }): Observable<any> {
    return this.http.post(`${this.baseUrl}/appointments`, payload);
  }
}
