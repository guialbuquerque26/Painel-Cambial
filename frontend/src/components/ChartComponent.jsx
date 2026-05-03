import React, { useEffect, useRef } from 'react';
import { createChart, AreaSeries } from 'lightweight-charts';

function ChartComponent({ data, isUp }) {
  const chartContainerRef = useRef();
  
  useEffect(() => {
    if (!chartContainerRef.current) return;
    
    const handleResize = () => {
      chart.applyOptions({ width: chartContainerRef.current.clientWidth });
    };

    const chart = createChart(chartContainerRef.current, {
      layout: {
        background: { type: 'solid', color: 'transparent' },
        textColor: '#A1A1AA',
      },
      grid: {
        vertLines: { color: 'transparent' },
        horzLines: { color: '#27272A' },
      },
      width: chartContainerRef.current.clientWidth,
      height: 250,
      timeScale: {
        timeVisible: false,
        borderVisible: false,
      },
      rightPriceScale: {
        borderVisible: false,
      }
    });
    
    const lineColor = isUp ? '#10B981' : '#F43F5E';
    const topColor = isUp ? 'rgba(16, 185, 129, 0.4)' : 'rgba(244, 63, 94, 0.4)';
    const bottomColor = isUp ? 'rgba(16, 185, 129, 0.0)' : 'rgba(244, 63, 94, 0.0)';

    const mainSeries = chart.addSeries(AreaSeries, {
      lineColor: lineColor,
      topColor: topColor,
      bottomColor: bottomColor,
      lineWidth: 2,
      crosshairMarkerRadius: 4,
    });
    
    mainSeries.setData(data);
    chart.timeScale().fitContent();
    
    window.addEventListener('resize', handleResize);
    
    return () => {
      window.removeEventListener('resize', handleResize);
      chart.remove();
    };
  }, [data, isUp]);

  return <div ref={chartContainerRef} style={{ width: '100%', height: '250px' }} />;
}

export default ChartComponent;
