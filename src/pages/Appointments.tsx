import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Calendar, Video, Clock, User, Stethoscope, Users } from 'lucide-react';
import AppointmentBooker from '@/components/AppointmentBooker';
import VideoCallInterface from '@/components/VideoCallInterface';
import DoctorDashboard from '@/components/DoctorDashboard';
import PatientDashboard from '@/components/PatientDashboard';

const Appointments = () => {
  const [userRole, setUserRole] = useState<'patient' | 'doctor'>('patient');
  const [activeAppointment, setActiveAppointment] = useState<any>(null);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 p-4 md:p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div className="text-center space-y-4">
          <div className="inline-flex items-center gap-3 bg-gradient-to-r from-blue-600/20 to-purple-600/20 border border-blue-500/30 rounded-2xl px-6 py-3 backdrop-blur-sm">
            <Video className="h-8 w-8 text-blue-400" />
            <h1 className="text-3xl font-bold text-white">Medical Appointments</h1>
          </div>
          <p className="text-slate-300 text-lg max-w-2xl mx-auto">
            Connect with healthcare professionals through secure video consultations
          </p>
        </div>

        {/* Role Selector */}
        <Card className="neural-card">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-white">
              <Users className="h-5 w-5 text-blue-400" />
              Select Your Role
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex gap-4 justify-center">
              <Button
                onClick={() => setUserRole('patient')}
                variant={userRole === 'patient' ? 'default' : 'outline'}
                className="cyber-button-enhanced"
              >
                <User className="h-4 w-4 mr-2" />
                Patient
              </Button>
              <Button
                onClick={() => setUserRole('doctor')}
                variant={userRole === 'doctor' ? 'default' : 'outline'}
                className="cyber-button-success"
              >
                <Stethoscope className="h-4 w-4 mr-2" />
                Doctor
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Main Content */}
        <Tabs defaultValue="dashboard" className="space-y-6">
          <TabsList className="grid grid-cols-4 w-full bg-slate-800/50 border border-slate-700/50">
            <TabsTrigger value="dashboard" className="text-slate-300">Dashboard</TabsTrigger>
            <TabsTrigger value="book" className="text-slate-300">Book Appointment</TabsTrigger>
            <TabsTrigger value="video" className="text-slate-300">Video Call</TabsTrigger>
            <TabsTrigger value="history" className="text-slate-300">History</TabsTrigger>
          </TabsList>

          <TabsContent value="dashboard" className="space-y-6">
            {userRole === 'patient' ? (
              <PatientDashboard onStartCall={setActiveAppointment} />
            ) : (
              <DoctorDashboard onStartCall={setActiveAppointment} />
            )}
          </TabsContent>

          <TabsContent value="book" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <AppointmentBooker />
              <Card className="neural-card">
                <CardHeader>
                  <CardTitle className="text-white">Available Doctors</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {[
                    { name: 'Dr. Sarah Johnson', specialty: 'Cardiology', available: true },
                    { name: 'Dr. Michael Chen', specialty: 'Dermatology', available: false },
                    { name: 'Dr. Emily Rodriguez', specialty: 'General Practice', available: true },
                  ].map((doctor, index) => (
                    <div key={index} className="flex items-center justify-between p-3 bg-slate-800/50 rounded-lg">
                      <div>
                        <p className="font-medium text-white">{doctor.name}</p>
                        <p className="text-sm text-slate-400">{doctor.specialty}</p>
                      </div>
                      <Badge variant={doctor.available ? 'default' : 'secondary'}>
                        {doctor.available ? 'Available' : 'Busy'}
                      </Badge>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="video" className="space-y-6">
            <VideoCallInterface 
              appointment={activeAppointment}
              userRole={userRole}
              onEndCall={() => setActiveAppointment(null)}
            />
          </TabsContent>

          <TabsContent value="history" className="space-y-6">
            <Card className="neural-card">
              <CardHeader>
                <CardTitle className="text-white">Appointment History</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {[
                  { date: '2024-01-15', doctor: 'Dr. Sarah Johnson', type: 'Cardiology Consultation', duration: '30 min' },
                  { date: '2024-01-10', doctor: 'Dr. Emily Rodriguez', type: 'General Checkup', duration: '45 min' },
                  { date: '2024-01-05', doctor: 'Dr. Michael Chen', type: 'Dermatology Review', duration: '25 min' },
                ].map((appointment, index) => (
                  <div key={index} className="flex items-center justify-between p-4 bg-slate-800/50 rounded-lg">
                    <div className="space-y-1">
                      <p className="font-medium text-white">{appointment.type}</p>
                      <div className="flex items-center gap-4 text-sm text-slate-400">
                        <span className="flex items-center gap-1">
                          <Calendar className="h-3 w-3" />
                          {appointment.date}
                        </span>
                        <span className="flex items-center gap-1">
                          <User className="h-3 w-3" />
                          {appointment.doctor}
                        </span>
                        <span className="flex items-center gap-1">
                          <Clock className="h-3 w-3" />
                          {appointment.duration}
                        </span>
                      </div>
                    </div>
                    <Button variant="outline" size="sm" className="cyber-button">
                      View Details
                    </Button>
                  </div>
                ))}
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default Appointments;