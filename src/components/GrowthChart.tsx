import React, { useEffect, useRef } from 'react';
import * as d3 from 'd3';
import { TrendingUp, Award, Users } from 'lucide-react';

export const GrowthChart: React.FC = () => {
  const chartRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!chartRef.current) return;

    // Clear previous SVG if any
    d3.select(chartRef.current).selectAll('*').remove();

    const data = [
      { month: 'Jan', teams: 120, productivity: 2.1 },
      { month: 'Feb', teams: 240, productivity: 3.4 },
      { month: 'Mar', teams: 450, productivity: 4.8 },
      { month: 'Apr', teams: 780, productivity: 6.2 },
      { month: 'May', teams: 1200, productivity: 8.5 },
      { month: 'Jun', teams: 1850, productivity: 11.2 },
    ];

    const containerWidth = chartRef.current.clientWidth || 600;
    const margin = { top: 30, right: 30, bottom: 40, left: 50 };
    const width = containerWidth - margin.left - margin.right;
    const height = 320 - margin.top - margin.bottom;

    const svg = d3.select(chartRef.current)
      .append('svg')
      .attr('width', width + margin.left + margin.right)
      .attr('height', height + margin.top + margin.bottom)
      .append('g')
      .attr('transform', `translate(${margin.left},${margin.top})`);

    // X scale
    const x = d3.scalePoint()
      .domain(data.map(d => d.month))
      .range([0, width])
      .padding(0.5);

    // Y scale for Teams
    const y = d3.scaleLinear()
      .domain([0, d3.max(data, d => d.teams)! * 1.15])
      .range([height, 0]);

    // X Axis
    svg.append('g')
      .attr('transform', `translate(0,${height})`)
      .call(d3.axisBottom(x).tickSize(0))
      .selectAll('text')
      .attr('fill', '#94a3b8')
      .style('font-size', '12px')
      .style('font-family', 'Plus Jakarta Sans, sans-serif');

    // Y Axis
    svg.append('g')
      .call(d3.axisLeft(y).ticks(5).tickSize(-width))
      .selectAll('text')
      .attr('fill', '#94a3b8')
      .style('font-size', '11px')
      .style('font-family', 'Plus Jakarta Sans, sans-serif');

    // Style grid lines
    svg.selectAll('.domain').remove();
    svg.selectAll('.tick line')
      .attr('stroke', '#1e293b')
      .attr('stroke-dasharray', '3,3');

    // Area generator
    const area = d3.area<any>()
      .x(d => x(d.month)!)
      .y0(height)
      .y1(d => y(d.teams))
      .curve(d3.curveCatmullRom.alpha(0.5));

    // Gradient definition
    const defs = svg.append('defs');
    const gradient = defs.append('linearGradient')
      .attr('id', 'growth-gradient')
      .attr('x1', '0%').attr('y1', '0%')
      .attr('x2', '0%').attr('y2', '100%');

    gradient.append('stop')
      .attr('offset', '0%')
      .attr('stop-color', '#6366f1')
      .attr('stop-opacity', 0.5);

    gradient.append('stop')
      .attr('offset', '100%')
      .attr('stop-color', '#6366f1')
      .attr('stop-opacity', 0.0);

    // Append Area
    svg.append('path')
      .datum(data)
      .attr('fill', 'url(#growth-gradient)')
      .attr('d', area);

    // Line generator
    const valueline = d3.line<any>()
      .x(d => x(d.month)!)
      .y(d => y(d.teams))
      .curve(d3.curveCatmullRom.alpha(0.5));

    // Append Line
    svg.append('path')
      .datum(data)
      .attr('fill', 'none')
      .attr('stroke', '#818cf8')
      .attr('stroke-width', 3)
      .attr('d', valueline);

    // Data points (circles)
    svg.selectAll('.dot')
      .data(data)
      .enter()
      .append('circle')
      .attr('cx', d => x(d.month)!)
      .attr('cy', d => y(d.teams))
      .attr('r', 5)
      .attr('fill', '#38bdf8')
      .attr('stroke', '#0f172a')
      .attr('stroke-width', 2);

  }, []);

  return (
    <section id="growth-metrics" className="py-24 border-t border-slate-900 bg-slate-950">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-center">
          <div className="space-y-6 lg:col-span-1">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-xs font-semibold">
              <TrendingUp className="w-3.5 h-3.5" />
              <span>D3.js Data Visualization</span>
            </div>
            <h3 className="text-3xl font-extrabold text-white tracking-tight">
              NexusFlow Growth & Productivity Gains
            </h3>
            <p className="text-slate-400 text-sm leading-relaxed">
              Visualizing active enterprise teams scaling over time with an average 11.2x productivity multiplier under the direction of Atharv Nandkishor Bhanuse.
            </p>

            <div className="grid grid-cols-2 gap-4 pt-4">
              <div className="p-4 rounded-xl bg-slate-900 border border-slate-800">
                <span className="text-xs text-slate-400 font-medium">Active Teams</span>
                <p className="text-2xl font-bold text-white mt-1">1,850+</p>
              </div>
              <div className="p-4 rounded-xl bg-slate-900 border border-slate-800">
                <span className="text-xs text-slate-400 font-medium">Productivity Gain</span>
                <p className="text-2xl font-bold text-emerald-400 mt-1">11.2x</p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-2 p-6 sm:p-8 rounded-3xl bg-slate-900/60 border border-slate-800 shadow-2xl">
            <div className="flex items-center justify-between pb-6 border-b border-slate-800">
              <div className="flex items-center gap-2 text-white font-bold text-sm">
                <Users className="w-4 h-4 text-indigo-400" />
                <span>Active Enterprise Teams (Q1 - Q2 Growth)</span>
              </div>
              <span className="text-xs font-mono text-emerald-400 bg-emerald-500/10 px-2.5 py-1 rounded-full border border-emerald-500/20">
                +340% YoY
              </span>
            </div>
            <div ref={chartRef} className="w-full pt-4 overflow-x-auto" />
          </div>
        </div>
      </div>
    </section>
  );
};
