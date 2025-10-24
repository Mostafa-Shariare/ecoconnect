import React from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';

const ImpactChart = ({ challenges = [] }) => {
  // Aggregate impact across all challenges with safe access
  const totalCo2 = challenges.reduce((sum, c) => sum + (c.impactMetrics?.co2Saved || 0), 0);
  const totalActions = challenges.reduce((sum, c) => sum + (c.impactMetrics?.totalActions || 0), 0);
  const treesSaved = Math.round(totalCo2 / 20); // Rough: 20kg CO2/tree/year

  const data = [
    { name: 'CO2 Saved (kg)', value: totalCo2 },
    { name: 'Actions Taken', value: totalActions },
    { name: 'Trees Saved', value: treesSaved }
  ];

  return (
    <div className="bg-white p-4 rounded-lg shadow-md h-80">
      <h3 className="font-semibold mb-4">Group Impact Metrics</h3>
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data}>
          <XAxis dataKey="name" />
          <YAxis />
          <Tooltip />
          <Bar dataKey="value" fill="#10B981" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default ImpactChart;