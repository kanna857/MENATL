
import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { Pill, Plus, Clock } from 'lucide-react';
import { useFamilyData } from '@/hooks/useFamilyData';

interface MedicationRemindersProps {
  familyId: string;
}

const MedicationReminders = ({ familyId }: MedicationRemindersProps) => {
  const { familyMembers, createMedicationReminder } = useFamilyData();
  const [showAddReminder, setShowAddReminder] = useState(false);
  const [isCreating, setIsCreating] = useState(false);
  const [newReminder, setNewReminder] = useState({
    for_member_id: '',
    medication_name: '',
    dosage: '',
    frequency: '',
    start_date: '',
    end_date: '',
    notes: '',
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newReminder.for_member_id || !newReminder.medication_name) return;

    setIsCreating(true);
    const result = await createMedicationReminder(familyId, newReminder.for_member_id, {
      medication_name: newReminder.medication_name,
      dosage: newReminder.dosage || undefined,
      frequency: newReminder.frequency || undefined,
      start_date: newReminder.start_date,
      end_date: newReminder.end_date || undefined,
      notes: newReminder.notes || undefined,
    });

    if (result) {
      setNewReminder({
        for_member_id: '',
        medication_name: '',
        dosage: '',
        frequency: '',
        start_date: '',
        end_date: '',
        notes: '',
      });
      setShowAddReminder(false);
    }
    setIsCreating(false);
  };

  return (
    <Card>
      <CardHeader>
        <div className="flex justify-between items-center">
          <CardTitle className="flex items-center gap-2">
            <Pill className="h-5 w-5" />
            Medication Reminders
          </CardTitle>
          <Dialog open={showAddReminder} onOpenChange={setShowAddReminder}>
            <DialogTrigger asChild>
              <Button>
                <Plus className="h-4 w-4 mr-2" />
                Add Reminder
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-md">
              <DialogHeader>
                <DialogTitle>Create Medication Reminder</DialogTitle>
              </DialogHeader>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <Label htmlFor="for_member_id">Family Member</Label>
                  <Select value={newReminder.for_member_id} onValueChange={(value) => setNewReminder({ ...newReminder, for_member_id: value })}>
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
                  <Label htmlFor="medication_name">Medication Name</Label>
                  <Input
                    id="medication_name"
                    value={newReminder.medication_name}
                    onChange={(e) => setNewReminder({ ...newReminder, medication_name: e.target.value })}
                    placeholder="e.g., Tylenol, Vitamins"
                    required
                  />
                </div>

                <div>
                  <Label htmlFor="dosage">Dosage</Label>
                  <Input
                    id="dosage"
                    value={newReminder.dosage}
                    onChange={(e) => setNewReminder({ ...newReminder, dosage: e.target.value })}
                    placeholder="e.g., 500mg, 1 tablet"
                  />
                </div>

                <div>
                  <Label htmlFor="frequency">Frequency</Label>
                  <Select value={newReminder.frequency} onValueChange={(value) => setNewReminder({ ...newReminder, frequency: value })}>
                    <SelectTrigger>
                      <SelectValue placeholder="How often?" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="once_daily">Once daily</SelectItem>
                      <SelectItem value="twice_daily">Twice daily</SelectItem>
                      <SelectItem value="three_times_daily">Three times daily</SelectItem>
                      <SelectItem value="four_times_daily">Four times daily</SelectItem>
                      <SelectItem value="weekly">Weekly</SelectItem>
                      <SelectItem value="as_needed">As needed</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label htmlFor="start_date">Start Date</Label>
                  <Input
                    id="start_date"
                    type="date"
                    value={newReminder.start_date}
                    onChange={(e) => setNewReminder({ ...newReminder, start_date: e.target.value })}
                    required
                  />
                </div>

                <div>
                  <Label htmlFor="end_date">End Date (Optional)</Label>
                  <Input
                    id="end_date"
                    type="date"
                    value={newReminder.end_date}
                    onChange={(e) => setNewReminder({ ...newReminder, end_date: e.target.value })}
                  />
                </div>

                <div>
                  <Label htmlFor="notes">Notes</Label>
                  <Textarea
                    id="notes"
                    value={newReminder.notes}
                    onChange={(e) => setNewReminder({ ...newReminder, notes: e.target.value })}
                    placeholder="Special instructions, side effects to watch for, etc."
                    rows={3}
                  />
                </div>

                <Button type="submit" disabled={isCreating} className="w-full">
                  {isCreating ? 'Creating...' : 'Create Reminder'}
                </Button>
              </form>
            </DialogContent>
          </Dialog>
        </div>
      </CardHeader>
      <CardContent>
        <div className="text-center py-8 text-muted-foreground">
          <Pill className="h-12 w-12 mx-auto mb-4 opacity-50" />
          <p>No medication reminders yet</p>
          <p className="text-sm">Create your first reminder to get started</p>
        </div>
      </CardContent>
    </Card>
  );
};

export default MedicationReminders;
