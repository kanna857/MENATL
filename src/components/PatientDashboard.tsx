import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  Calendar, 
  Clock, 
  Video, 
  User, 
  Bell,
  FileText,
  Heart,
  Activity,
  Phone
} from 'lucide-react';

interface PatientDashboardProps {
  onStartCall: (appointment: any) => void;
}

const PatientDashboard: React.FC<PatientDashboardProps> = ({ onStartCall }) => {
  const upcomingAppointments = [
    {
      id: 1,
      doctor: 'Dr. Sarah Johnson',
      specialty: 'Cardiology',
      date: '2024-01-15',
      time: '10:30 AM',
      type: 'Follow-up Consultation',
      status: 'confirmed',
      canJoin: true
    },
    {
      id: 2,
      doctor: 'Dr. Michael Chen',
      specialty: 'Dermatology',
      date: '2024-01-18',
      time: '2:00 PM',
      type: 'Initial Consultation',
      status: 'pending',
      canJoin: false
    },
    {
      id: 3,
      doctor: 'Dr. Emily Rodriguez',
      specialty: 'General Practice',
      date: '2024-01-20',
      time: '11:15 AM',
      type: 'Annual Checkup',
      status: 'confirmed',
      canJoin: false
    }
  ];

  const healthMetrics = [
    { label: 'Heart Rate', value: '72 BPM', status: 'normal', icon: Heart },
    { label: 'Blood Pressure', value: '120/80', status: 'normal', icon: Activity },
    { label: 'Temperature', value: '98.6°F', status: 'normal', icon: Bell },
  ];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      {/* Upcoming Appointments */}
      <div className="lg:col-span-2">
        <Card className="neural-card">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-white">
              <Calendar className="h-5 w-5 text-blue-400" />
              Upcoming Appointments
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {upcomingAppointments.map((appointment) => (
              <div
                key={appointment.id}
                className="p-4 bg-slate-800/50 rounded-lg border border-slate-700/50 space-y-3"
              >
                <div className="flex items-start justify-between">
                  <div className="space-y-1">
                    <h3 className="font-semibold text-white">{appointment.doctor}</h3>
                    <p className="text-sm text-slate-400">{appointment.specialty}</p>
                    <p className="text-sm text-slate-300">{appointment.type}</p>
                  </div>
                  <Badge
                    variant={
                      appointment.status === 'confirmed' ? 'default' :
                      appointment.status === 'pending' ? 'secondary' : 'destructive'
                    }
                  >
                    {appointment.status}
                  </Badge>
                </div>

                <div className="flex items-center gap-4 text-sm text-slate-400">
                  <span className="flex items-center gap-1">
                    <Calendar className="h-3 w-3" />
                    {appointment.date}
                  </span>
                  <span className="flex items-center gap-1">
                    <Clock className="h-3 w-3" />
                    {appointment.time}
                  </span>
                </div>

                <div className="flex gap-3">
                  <Button
                    onClick={() => onStartCall(appointment)}
                    disabled={!appointment.canJoin}
                    className="cyber-button-enhanced"
                    size="sm"
                  >
                    <Video className="h-4 w-4 mr-2" />
                    {appointment.canJoin ? 'Join Call' : 'Not Started'}
                  </Button>
                  <Button variant="outline" size="sm" className="cyber-button">
                    <FileText className="h-4 w-4 mr-2" />
                    Details
                  </Button>
                  <Button variant="outline" size="sm" className="cyber-button">
                    <Phone className="h-4 w-4 mr-2" />
                    Audio Only
                  </Button>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      {/* Patient Info & Health Metrics */}
      <div className="space-y-6">
        {/* Patient Profile */}
        <Card className="neural-card">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-white">
              <User className="h-5 w-5 text-green-400" />
              Patient Profile
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="text-center space-y-2">
              <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-500 rounded-full mx-auto flex items-center justify-center">
                <User className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-lg font-semibold text-white">John Doe</h3>
              <p className="text-sm text-slate-400">Patient ID: PAT-2024-001</p>
            </div>
            
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-slate-400">Age:</span>
                <span className="text-white">32 years</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Blood Type:</span>
                <span className="text-white">O+</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Emergency Contact:</span>
                <span className="text-white">+1 234-567-8900</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Health Metrics */}
        <Card className="neural-card">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-white">
              <Activity className="h-5 w-5 text-red-400" />
              Health Metrics
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {healthMetrics.map((metric, index) => (
              <div
                key={index}
                className="flex items-center justify-between p-3 bg-slate-800/50 rounded-lg"
              >
                <div className="flex items-center gap-3">
                  <metric.icon className="h-5 w-5 text-blue-400" />
                  <div>
                    <p className="text-sm font-medium text-white">{metric.label}</p>
                    <p className="text-xs text-slate-400">{metric.value}</p>
                  </div>
                </div>
                <Badge variant="default" className="bg-green-600 text-white">
                  {metric.status}
                </Badge>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Quick Actions */}
        <Card className="neural-card">
          <CardHeader>
            <CardTitle className="text-white">Quick Actions</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <Button className="w-full cyber-button-enhanced">
              <Calendar className="h-4 w-4 mr-2" />
              Book New Appointment
            </Button>
            <Button className="w-full cyber-button" variant="outline">
              <FileText className="h-4 w-4 mr-2" />
              View Medical Records
            </Button>
            <Button className="w-full cyber-button" variant="outline">
              <Bell className="h-4 w-4 mr-2" />
              Set Medication Reminder
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default PatientDashboard;