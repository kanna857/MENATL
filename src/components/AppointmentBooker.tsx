
import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

const AppointmentBooker = () => {
  const [doctorSpecialty, setDoctorSpecialty] = useState('');
  const [appointmentDate, setAppointmentDate] = useState('');
  const [appointmentTime, setAppointmentTime] = useState('');

  const bookAppointment = () => {
    if (doctorSpecialty && appointmentDate && appointmentTime) {
      console.log('Booking appointment:', { doctorSpecialty, appointmentDate, appointmentTime });
      // This would typically integrate with a healthcare booking system
    }
  };

  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle className="text-lg">📅 Book an Appointment</CardTitle>
        <p className="text-sm text-muted-foreground">Schedule your next healthcare appointment</p>
      </CardHeader>
      <CardContent className="space-y-4">
        <div>
          <Label htmlFor="doctor-specialty">Doctor/Specialty</Label>
          <Select value={doctorSpecialty} onValueChange={setDoctorSpecialty}>
            <SelectTrigger>
              <SelectValue placeholder="e.g., Dr. Smith or Annual Check-up" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="general">General Practitioner</SelectItem>
              <SelectItem value="cardiology">Cardiologist</SelectItem>
              <SelectItem value="dermatology">Dermatologist</SelectItem>
              <SelectItem value="dentist">Dentist</SelectItem>
              <SelectItem value="ophthalmology">Ophthalmologist</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div>
          <Label htmlFor="appointment-date">Date</Label>
          <Input
            id="appointment-date"
            type="date"
            value={appointmentDate}
            onChange={(e) => setAppointmentDate(e.target.value)}
          />
        </div>

        <div>
          <Label htmlFor="appointment-time">Time</Label>
          <Input
            id="appointment-time"
            type="time"
            value={appointmentTime}
            onChange={(e) => setAppointmentTime(e.target.value)}
          />
        </div>

        <Button onClick={bookAppointment} className="w-full">
          Book Appointment
        </Button>
      </CardContent>
    </Card>
  );
};

export default AppointmentBooker;
