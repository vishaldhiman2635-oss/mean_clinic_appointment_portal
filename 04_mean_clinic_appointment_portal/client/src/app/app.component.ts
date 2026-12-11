import { Component, OnInit, inject } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from "@angular/forms";
import { ClinicService } from "./services/clinic.service";

@Component({
  selector: "app-root",
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <main style="max-width:860px;margin:2rem auto;font-family:system-ui,sans-serif">
      <h1>MediSlot Clinic Portal</h1>
      <section *ngIf="!loggedIn">
        <form (ngSubmit)="onLogin()" style="display:flex;gap:8px">
          <input [(ngModel)]="email" name="email" placeholder="Email" required />
          <input [(ngModel)]="password" name="password" type="password" placeholder="Password" required />
          <button type="submit">Sign In</button>
        </form>
      </section>

      <section *ngIf="loggedIn">
        <h3>Book Appointment</h3>
        <form (ngSubmit)="onBook()" style="display:flex;gap:8px;flex-wrap:wrap">
          <select [(ngModel)]="booking.doctorId" name="doctorId" required>
            <option *ngFor="let d of doctors" [value]="d._id">{{ d.name }} ({{ d.specialty }})</option>
          </select>
          <input [(ngModel)]="booking.slotStart" name="slotStart" type="datetime-local" required />
          <input [(ngModel)]="booking.reason" name="reason" placeholder="Reason for visit" required />
          <button type="submit">Book Slot</button>
        </form>

        <h3>Upcoming Appointments</h3>
        <ul>
          <li *ngFor="let a of appointments">
            {{ a.slotStart | date:'short' }} — Dr. {{ a.doctor?.name }} ({{ a.status }}) : {{ a.reason }}
          </li>
        </ul>
      </section>
    </main>
  `,
})
export class AppComponent implements OnInit {
  private clinic = inject(ClinicService);
  loggedIn = !!localStorage.getItem("medislot_token");
  email = "";
  password = "";
  doctors: any[] = [];
  appointments: any[] = [];
  booking = { doctorId: "", slotStart: "", reason: "" };

  ngOnInit() {
    if (this.loggedIn) this.loadData();
  }

  onLogin() {
    this.clinic.login(this.email, this.password).subscribe((res) => {
      localStorage.setItem("medislot_token", res.token);
      this.loggedIn = true;
      this.loadData();
    });
  }

  loadData() {
    this.clinic.getDoctors().subscribe((d) => (this.doctors = d));
    this.clinic.getAppointments().subscribe((a) => (this.appointments = a));
  }

  onBook() {
    this.clinic.bookAppointment(this.booking).subscribe(() => this.loadData());
  }
}
