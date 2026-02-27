
import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { Calendar, Plus, MapPin, User } from 'lucide-react';
import { useFamilyData } from '@/hooks/useFamilyData';

interface AppointmentsListProps {
  familyId: string;
}

const AppointmentsList = ({ familyId }: AppointmentsListProps) => {
  const { familyMembers, createAppointment } = useFamilyData();
  const [showAddAppointment, setShowAddAppointment] = useState(false);
  const [isCreating, setIsCreating] = useState(false);
  const [newAppointment, setNewAppointment] = useState({
    for_member_id: '',
    title: '',
    description: '',
    appointment_date: '',
    location: '',
    doctor_name: '',
    appointment_type: '',
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newAppointment.for_member_id || !newAppointment.title || !newAppointment.appointment_date) return;

    setIsCreating(true);
    const result = await createAppointment(familyId, newAppointment.for_member_id, {
      title: newAppointment.title,
      description: newAppointment.description || undefined,
      appointment_date: newAppointment.appointment_date,
      location: newAppointment.location || undefined,
      doctor_name: newAppointment.doctor_name || undefined,
      appointment_type: newAppointment.appointment_type || undefined,
    });

    if (result) {
      setNewAppointment({
        for_member_id: '',
        title: '',
        description: '',
        appointment_date: '',
        location: '',
        doctor_name: '',
        appointment_type: '',
      });
      setShowAddAppointment(false);
    }
    setIsCreating(false);
  };

  return (
    <Card>
      <CardHeader>
        <div className="flex justify-between items-center">
          <CardTitle className="flex items-center gap-2">
            <Calendar className="h-5 w-5" />
            Appointments
          </CardTitle>
          <Dialog open={showAddAppointment} onOpenChange={setShowAddAppointment}>
            <DialogTrigger asChild>
              <Button>
                <Plus className="h-4 w-4 mr-2" />
                Schedule
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-md">
              <DialogHeader>
                <DialogTitle>Schedule Appointment</DialogTitle>
              </DialogHeader>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <Label htmlFor="for_member_id">Family Member</Label>
                  <Select value={newAppointment.for_member_id} onValueChange={(value) => setNewAppointment({ ...newAppointment, for_member_id: value })}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select family member" />
                    </SelectTrigger>
                    <SelectContent>
                      {familyMembers.map((member) => (
                        <SelectItem key={member.id} value={member.id}>
                          {member.nickname}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label htmlFor="title">Appointment Title</Label>
                  <Input
                    id="title"
                    value={newAppointment.title}
                    onChange={(e) => setNewAppointment({ ...newAppointment, title: e.target.value })}
                    placeholder="e.g., Annual Checkup, Dental Cleaning"
                    required
                  />
                </div>

                <div>
                  <Label htmlFor="appointment_type">Appointment Type</Label>
                  <Select value={newAppointment.appointment_type} onValueChange={(value) => setNewAppointment({ ...newAppointment, appointment_type: value })}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="checkup">Regular Checkup</SelectItem>
                      <SelectItem value="vaccination">Vaccination</SelectItem>
                      <SelectItem value="dental">Dental</SelectItem>
                      <SelectItem value="specialist">Specialist</SelectItem>
                      <SelectItem value="emergency">Emergency</SelectItem>
                      <SelectItem value="follow_up">Follow-up</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label htmlFor="appointment_date">Date & Time</Label>
                  <Input
                    id="appointment_date"
                    type="datetime-local"
                    value={newAppointment.appointment_date}
                    onChange={(e) => setNewAppointment({ ...newAppointment, appointment_date: e.target.value })}
                    required
                  />
                </div>

                <div>
                  <Label htmlFor="doctor_name">Doctor/Provider</Label>
                  <Input
                    id="doctor_name"
                    value={newAppointment.doctor_name}
                    onChange={(e) => setNewAppointment({ ...newAppointment, doctor_name: e.target.value })}
                    placeholder="Dr. Smith, Pediatric Clinic"
                  />
                </div>

                <div>
                  <Label htmlFor="location">Location</Label>
                  <Input
                    id="location"
                    value={newAppointment.location}
                    onChange={(e) => setNewAppointment({ ...newAppointment, location: e.target.value })}
                    placeholder="Hospital, clinic address"
                  />
                </div>

                <div>
                  <Label htmlFor="description">Notes</Label>
                  <Textarea
                    id="description"
                    value={newAppointment.description}
                    onChange={(e) => setNewAppointment({ ...newAppointment, description: e.target.value })}
                    placeholder="Additional notes, preparation instructions"
                    rows={3}
                  />
                </div>

                <Button type="submit" disabled={isCreating} className="w-full">
                  {isCreating ? 'Scheduling...' : 'Schedule Appointment'}
                </Button>
              </form>
            </DialogContent>
          </Dialog>
        </div>
      </CardHeader>
      <CardContent>
        <div className="text-center py-8 text-muted-foreground">
          <Calendar className="h-12 w-12 mx-auto mb-4 opacity-50" />
          <p>No appointments scheduled</p>
          <p className="text-sm">Schedule your first appointment to get started</p>
        </div>
      </CardContent>
    </Card>
  );
};

export default AppointmentsList;
