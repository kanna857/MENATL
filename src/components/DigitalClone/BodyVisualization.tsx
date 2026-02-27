import React from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, PerspectiveCamera } from '@react-three/drei';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { User } from 'lucide-react';
import BodyModel from './BodyModel';
import VitalSigns from './VitalSigns';

interface BodyVisualizationProps {
  isSimulating?: boolean;
}

const BodyVisualization = ({ isSimulating = false }: BodyVisualizationProps) => {
  return (
    <Card className="bg-slate-800/50 border-slate-700 text-white">
      <CardHeader className="pb-3 sm:pb-6">
        <CardTitle className="flex flex-col sm:flex-row items-start sm:items-center gap-2 text-lg sm:text-xl">
          <div className="flex items-center gap-2">
            <User className="h-4 w-4 sm:h-5 sm:w-5" />
            <span className="text-sm sm:text-base">Digital Twin Visualization</span>
          </div>
          {isSimulating && (
            <div className="flex items-center gap-2 ml-0 sm:ml-auto">
              <div className="w-2 h-2 bg-cyan-400 rounded-full animate-pulse"></div>
              <span className="text-xs sm:text-sm text-cyan-400 font-medium">SIMULATION ACTIVE</span>
            </div>
          )}
        </CardTitle>
      </CardHeader>
      <CardContent className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-6 p-3 sm:p-6">
        <div className={`lg:col-span-1 bg-slate-900/80 rounded-lg h-[300px] sm:h-[400px] lg:min-h-[400px] relative overflow-hidden scan-lines ${isSimulating ? 'border-2 border-cyan-400/50 shadow-lg shadow-cyan-400/20' : ''}`}>
          {/* Enhanced grid background */}
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:2rem_2rem] sm:bg-[size:3rem_3rem]"></div>
          
          {/* Simulation overlay effect */}
          {isSimulating && (
            <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/10 via-blue-500/10 to-purple-500/10 animate-pulse"></div>
          )}
          
          <div className="w-full h-full touch-manipulation">
            <Canvas>
              <PerspectiveCamera makeDefault position={[0, 0, 5]} />
              <OrbitControls 
                enablePan={false}
                enableZoom={true}
                enableRotate={true}
                minDistance={2}
                maxDistance={8}
              />
              
              {/* Ambient lighting */}
              <ambientLight intensity={0.4} />
              
              {/* Directional lights */}
              <directionalLight position={[10, 10, 5]} intensity={0.8} />
              <directionalLight position={[-10, -10, -5]} intensity={0.4} />
              
              {/* Point light for dramatic effect */}
              <pointLight position={[0, 5, 0]} intensity={0.6} color="#4F46E5" />
              
              <BodyModel isSimulating={isSimulating} />
            </Canvas>
          </div>
        </div>
        <div className="lg:col-span-2">
          <VitalSigns isSimulating={isSimulating} />
        </div>
      </CardContent>
    </Card>
  );
};

export default BodyVisualization;
