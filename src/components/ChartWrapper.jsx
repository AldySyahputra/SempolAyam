import React from 'react';
import { ResponsiveContainer } from 'recharts';

const ChartWrapper = ({ renderChart, height = 300 }) => {
  return (
    <div style={{ width: '100%', height: height }}>
      <ResponsiveContainer width="100%" height="100%">
        {renderChart()}
      </ResponsiveContainer>
    </div>
  );
};

export default ChartWrapper;
