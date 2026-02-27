import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  Calendar, 
  Clock, 
  Video, 
  Stethoscope, 
  Users,
  FileText,
  Phone,
  User,
  Activity,
  AlertCircle,
  CheckCircle2,
  Timer
} from 'lucide-react';

interface DoctorDashboardProps {
  onStartCall: (appointment: any) => void;
}

const DoctorDashboard: React.FC<DoctorDashboardProps> = ({ onStartCall }) => {
  const todayAppointments = [
    {
      id: 1,
      patient: 'John Doe',
      age: 32,
      time: '10:30 AM',
      type: 'Follow-up Consultation',
      condition: 'Hypertension',
      status: 'waiting',
      priority: 'high',
      duration: '30 min'
    },
    {
      id: 2,
      patient: 'Sarah Johnson',
      age: 45,
      time: '11:00 AM',
      type: 'Initial Consultation',
      condition: 'Diabetes Check',
      status: 'confirmed',
      priority: 'medium',
      duration: '45 min'
    },
    {
      id: 3,
      patient: 'Michael Chen',
      age: 28,
      time: '11:45 AM',
      type: 'Routine Checkup',
      condition: 'Annual Physical',
      status: 'upcoming',
      priority: 'low',
      duration: '30 min'
    },
    {
      id: 4,
      patient: 'Emily Rodriguez',
      age: 38,
      time: '2:00 PM',
      type: 'Consultation',
      condition: 'Skin Condition',
      status: 'upcoming',
      priority: 'medium',
      duration: '30 min'
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'waiting': return 'bg-yellow-600';
      case 'confirmed': return 'bg-green-600';
      case 'upcoming': return 'bg-blue-600';
      default: return 'bg-gray-600';
    }
  };

  const getPriorityIcon = (priority: string) => {
    switch (priority) {
      case 'high': return <AlertCircle className="h-4 w-4 text-red-400" />;
      case 'medium': return <Clock className="h-4 w-4 text-yellow-400" />;
      case 'low': return <CheckCircle2 className="h-4 w-4 text-green-400" />;
      default: return <Clock className="h-4 w-4 text-gray-400" />;
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      {/* Today's Schedule */}
      <div className="lg:col-span-2">
        <Card className="neural-card">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-white">
              <Calendar className="h-5 w-5 text-blue-400" />
              Today's Schedule
              <Badge className="ml-auto bg-blue-600 text-white">
                {todayAppointments.length} appointments
              </Badge>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {todayAppointments.map((appointment) => (
              <div
                key={appointment.id}
                className="p-4 bg-slate-800/50 rounded-lg border border-slate-700/50 space-y-3"
              >
                <div className="flex items-start justify-between">
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <h3 className="font-semibold text-white">{appointment.patient}</h3>
                      <span className="text-sm text-slate-400">({appointment.age} years)</span>
                      {getPriorityIcon(appointment.priority)}
                    </div>
                    <p className="text-sm text-slate-300">{appointment.type}</p>
                    <p className="text-sm text-slate-400">{appointment.condition}</p>
                  </div>
                  <div className="text-right space-y-2">
                    <Badge className={getStatusColor(appointment.status)}>
                      {appointment.status}
                    </Badge>
                    <div className="text-sm text-slate-400">
                      <div className="flex items-center gap-1">
                        <Clock className="h-3 w-3" />
                        {appointment.time}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1 text-sm text-slate-400">
                    <Timer className="h-3 w-3" />
                    {appointment.duration}
                  </div>
                  
                  <div className="flex gap-3">
                    <Button
                      onClick={() => onStartCall(appointment)}
                      disabled={appointment.status !== 'waiting'}
                      className="cyber-button-enhanced"
                      size="sm"
                    >
                      <Video className="h-4 w-4 mr-2" />
                      Start Call
                    </Button>
                    <Button variant="outline" size="sm" className="cyber-button">
                      <FileText className="h-4 w-4 mr-2" />
                      Records
                    </Button>
                    <Button variant="outline" size="sm" className="cyber-button">
                      <Phone className="h-4 w-4 mr-2" />
                      Audio
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      {/* Doctor Info & Stats */}
      <div className="space-y-6">
        {/* Doctor Profile */}
        <Card className="neural-card">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-white">
              <Stethoscope className="h-5 w-5 text-green-400" />
              Doctor Profile
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="text-center space-y-2">
              <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-teal-500 rounded-full mx-auto flex items-center justify-center">
                <Stethoscope className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-lg font-semibold text-white">Dr. Sarah Johnson</h3>
              <p className="text-sm text-slate-400">Cardiologist</p>
            </div>
            
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-slate-400">License:</span>
                <span className="text-white">MD-2019-4521</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Experience:</span>
                <span className="text-white">8 years</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Department:</span>
                <span className="text-white">Cardiology</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Today's Stats */}
        <Card className="neural-card">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-white">
              <Activity className="h-5 w-5 text-purple-400" />
              Today's Statistics
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-3">
              <div className="text-center p-3 bg-slate-800/50 rounded-lg">
                <div className="text-xl font-bold text-blue-400">4</div>
                <div className="text-xs text-slate-400">Appointments</div>
              </div>
              <div className="text-center p-3 bg-slate-800/50 rounded-lg">
                <div className="text-xl font-bold text-green-400">2</div>
                <div className="text-xs text-slate-400">Completed</div>
              </div>
              <div className="text-center p-3 bg-slate-800/50 rounded-lg">
                <div className="text-xl font-bold text-yellow-400">1</div>
                <div className="text-xs text-slate-400">Waiting</div>
              </div>
              <div className="text-center p-3 bg-slate-800/50 rounded-lg">
                <div className="text-xl font-bold text-purple-400">2h</div>
                <div className="text-xs text-slate-400">Total Time</div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Waiting Room */}
        <Card className="neural-card">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-white">
              <Users className="h-5 w-5 text-orange-400" />
              Waiting Room
              <Badge className="ml-auto bg-orange-600 text-white">1</Badge>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex items-center justify-between p-3 bg-slate-800/50 rounded-lg">
              <div className="flex items-center gap-3">
                <User className="h-5 w-5 text-blue-400" />
                <div>
                  <p className="text-sm font-medium text-white">John Doe</p>
                  <p className="text-xs text-slate-400">Waiting 5 minutes</p>
                </div>
              </div>
              <Button size="sm" className="cyber-button-enhanced">
                <Video className="h-4 w-4 mr-1" />
                Start
              </Button>
            </div>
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
              View Full Schedule
            </Button>
            <Button className="w-full cyber-button" variant="outline">
              <FileText className="h-4 w-4 mr-2" />
              Patient Records
            </Button>
            <Button className="w-full cyber-button" variant="outline">
              <Users className="h-4 w-4 mr-2" />
              Manage Waiting Room
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default DoctorDashboard;