
import React from 'react';
import Header from '@/components/Header';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';

const data = [
  { name: 'Day 1', uv: 4000, pv: 2400, amt: 2400 },
  { name: 'Day 2', uv: 3000, pv: 1398, amt: 2210 },
  { name: 'Day 3', uv: 2000, pv: 9800, amt: 2290 },
  { name: 'Day 4', uv: 2780, pv: 3908, amt: 2000 },
  { name: 'Day 5', uv: 1890, pv: 4800, amt: 2181 },
  { name: 'Day 6', uv: 2390, pv: 3800, amt: 2500 },
  { name: 'Day 7', uv: 3490, pv: 4300, amt: 2100 },
];

const Health = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      <Header />
      <div className="container mx-auto px-3 md:px-4 py-4 md:py-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
          {/* Overview Card */}
          <Card className="bg-white/80 backdrop-blur-sm border border-purple-200">
            <CardHeader>
              <CardTitle className="text-lg font-semibold">Overview</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-4xl font-bold text-primary">78</div>
              <p className="text-sm text-muted-foreground">Average Heart Rate</p>
            </CardContent>
          </Card>

          {/* Activity Card */}
          <Card className="bg-white/80 backdrop-blur-sm border border-purple-200">
            <CardHeader>
              <CardTitle className="text-lg font-semibold">Activity</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-4xl font-bold text-green-500">12,456</div>
              <p className="text-sm text-muted-foreground">Steps Today</p>
            </CardContent>
          </Card>

          {/* Sleep Card */}
          <Card className="bg-white/80 backdrop-blur-sm border border-purple-200">
            <CardHeader>
              <CardTitle className="text-lg font-semibold">Sleep</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-4xl font-bold text-blue-500">7.5</div>
              <p className="text-sm text-muted-foreground">Hours Last Night</p>
            </CardContent>
          </Card>

          {/* Mood Card */}
          <Card className="bg-white/80 backdrop-blur-sm border border-purple-200">
            <CardHeader>
              <CardTitle className="text-lg font-semibold">Mood</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-4xl font-bold text-yellow-500">😊</div>
              <p className="text-sm text-muted-foreground">Overall Happy</p>
            </CardContent>
          </Card>

          {/* Nutrition Card */}
          <Card className="bg-white/80 backdrop-blur-sm border border-purple-200">
            <CardHeader>
              <CardTitle className="text-lg font-semibold">Nutrition</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-4xl font-bold text-orange-500">1,850</div>
              <p className="text-sm text-muted-foreground">Calories Consumed</p>
            </CardContent>
          </Card>

          {/* Hydration Card */}
          <Card className="bg-white/80 backdrop-blur-sm border border-purple-200">
            <CardHeader>
              <CardTitle className="text-lg font-semibold">Hydration</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-4xl font-bold text-cyan-500">6</div>
              <p className="text-sm text-muted-foreground">Glasses of Water</p>
            </CardContent>
          </Card>
        </div>

        {/* Charts and Analytics */}
        <div className="mt-6 md:mt-8 grid grid-cols-1 lg:grid-cols-2 gap-4 md:gap-6">
          {/* Heart Rate Chart */}
          <Card className="bg-white/80 backdrop-blur-sm border border-purple-200">
            <CardHeader>
              <CardTitle className="text-lg font-semibold">Heart Rate Over Time</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <AreaChart data={data} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="name" />
                  <YAxis />
                  <Tooltip />
                  <Area type="monotone" dataKey="uv" stroke="#8884d8" fill="#8884d8" />
                </AreaChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          {/* Mood Tracker Chart */}
          <Card className="bg-white/80 backdrop-blur-sm border border-purple-200">
            <CardHeader>
              <CardTitle className="text-lg font-semibold">Mood Trends</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <AreaChart data={data} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="name" />
                  <YAxis />
                  <Tooltip />
                  <Area type="monotone" dataKey="pv" stroke="#82ca9d" fill="#82ca9d" />
                </AreaChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Health;
