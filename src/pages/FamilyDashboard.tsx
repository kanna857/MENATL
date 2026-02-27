
import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Users, Plus, Calendar, Pill, Heart, Baby } from 'lucide-react';
import { useFamilyData } from '@/hooks/useFamilyData';
import FamilyGroupCreator from '@/components/FamilyGroupCreator';
import FamilyMembersList from '@/components/FamilyMembersList';
import MedicationReminders from '@/components/MedicationReminders';
import AppointmentsList from '@/components/AppointmentsList';
import ChildHealthTracker from '@/components/ChildHealthTracker';

const FamilyDashboard = () => {
  const { loading, familyGroups, profile } = useFamilyData();
  const [selectedFamily, setSelectedFamily] = useState<string | null>(null);
  const [showCreateFamily, setShowCreateFamily] = useState(false);

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading family data...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50">
      <div className="container mx-auto px-4 py-8">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-800 mb-2">Family Health Dashboard</h1>
          <p className="text-gray-600">
            Manage your family's health, medications, and appointments in one place
          </p>
        </div>

        {familyGroups.length === 0 ? (
          <div className="max-w-md mx-auto">
            <Card>
              <CardHeader className="text-center">
                <Users className="h-12 w-12 mx-auto mb-4 text-blue-600" />
                <CardTitle>Welcome to Family Health</CardTitle>
                <p className="text-sm text-muted-foreground">
                  Create your first family group to start managing health together
                </p>
              </CardHeader>
              <CardContent>
                <FamilyGroupCreator />
              </CardContent>
            </Card>
          </div>
        ) : (
          <div className="space-y-6">
            {/* Family Group Selector */}
            <Card>
              <CardHeader>
                <div className="flex justify-between items-center">
                  <CardTitle className="flex items-center gap-2">
                    <Users className="h-5 w-5" />
                    Your Family Groups
                  </CardTitle>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setShowCreateFamily(!showCreateFamily)}
                  >
                    <Plus className="h-4 w-4 mr-2" />
                    New Family
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                {showCreateFamily && (
                  <div className="mb-4">
                    <FamilyGroupCreator />
                  </div>
                )}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {familyGroups.map((family) => (
                    <Card
                      key={family.id}
                      className={`cursor-pointer transition-all hover:shadow-md ${
                        selectedFamily === family.id ? 'ring-2 ring-blue-500' : ''
                      }`}
                      onClick={() => setSelectedFamily(family.id)}
                    >
                      <CardContent className="p-4">
                        <h3 className="font-semibold text-lg">{family.name}</h3>
                        <p className="text-sm text-muted-foreground">
                          Created {new Date(family.created_at).toLocaleDateString()}
                        </p>
                        {selectedFamily === family.id && (
                          <Badge className="mt-2">Selected</Badge>
                        )}
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Family Management Tabs */}
            {selectedFamily && (
              <Tabs defaultValue="members" className="w-full">
                <TabsList className="grid w-full grid-cols-4">
                  <TabsTrigger value="members" className="flex items-center gap-2">
                    <Users className="h-4 w-4" />
                    Members
                  </TabsTrigger>
                  <TabsTrigger value="medications" className="flex items-center gap-2">
                    <Pill className="h-4 w-4" />
                    Medications
                  </TabsTrigger>
                  <TabsTrigger value="appointments" className="flex items-center gap-2">
                    <Calendar className="h-4 w-4" />
                    Appointments
                  </TabsTrigger>
                  <TabsTrigger value="tracking" className="flex items-center gap-2">
                    <Baby className="h-4 w-4" />
                    Health Tracking
                  </TabsTrigger>
                </TabsList>

                <TabsContent value="members" className="mt-6">
                  <FamilyMembersList familyId={selectedFamily} />
                </TabsContent>

                <TabsContent value="medications" className="mt-6">
                  <MedicationReminders familyId={selectedFamily} />
                </TabsContent>

                <TabsContent value="appointments" className="mt-6">
                  <AppointmentsList familyId={selectedFamily} />
                </TabsContent>

                <TabsContent value="tracking" className="mt-6">
                  <ChildHealthTracker familyId={selectedFamily} />
                </TabsContent>
              </Tabs>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default FamilyDashboard;
