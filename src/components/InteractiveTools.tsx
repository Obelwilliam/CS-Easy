import React, { useState } from 'react';
import { 
  Binary, 
  Cpu, 
  Network, 
  Database, 
  Play, 
  RotateCcw, 
  Info, 
  Check, 
  ArrowRight,
  Sliders,
  Layers
} from 'lucide-react';
import { OSI_LAYERS_DATA, DEFAULT_SQL_STUDENTS, StudentRecord } from '../data/interactiveSimData';

type ToolTab = 'binary' | 'osi' | 'cpu' | 'sql';

export const InteractiveTools: React.FC = () => {
  const [activeTool, setActiveTool] = useState<ToolTab>('binary');

  // --- 1. BINARY CONVERTER STATE ---
  const [bits, setBits] = useState<boolean[]>([false, false, false, false, true, true, false, true]); // default 13
  const bitValues = [128, 64, 32, 16, 8, 4, 2, 1];

  const decimalValue = bits.reduce((acc, bit, idx) => acc + (bit ? bitValues[idx] : 0), 0);
  const binaryString = bits.map(b => (b ? '1' : '0')).join('');
  const hexString = '0x' + decimalValue.toString(16).toUpperCase().padStart(2, '0');
  const asciiChar = decimalValue >= 32 && decimalValue <= 126 ? String.fromCharCode(decimalValue) : 'Non-printable';

  const toggleBit = (index: number) => {
    const next = [...bits];
    next[index] = !next[index];
    setBits(next);
  };

  const setFromDecimal = (val: number) => {
    const clamped = Math.max(0, Math.min(255, val || 0));
    const nextBits = bitValues.map(weight => (clamped & weight) !== 0);
    setBits(nextBits);
  };

  // --- 2. OSI EXPLORER STATE ---
  const [selectedLayerNum, setSelectedLayerNum] = useState<number>(7);
  const currentLayer = OSI_LAYERS_DATA.find(l => l.layerNumber === selectedLayerNum) || OSI_LAYERS_DATA[0];

  // --- 3. CPU SCHEDULER STATE ---
  interface ProcessItem {
    id: string;
    arrival: number;
    burst: number;
    color: string;
  }

  const [processes, setProcesses] = useState<ProcessItem[]>([
    { id: 'P1', arrival: 0, burst: 6, color: 'bg-blue-500' },
    { id: 'P2', arrival: 1, burst: 4, color: 'bg-emerald-500' },
    { id: 'P3', arrival: 2, burst: 8, color: 'bg-amber-500' },
    { id: 'P4', arrival: 3, burst: 3, color: 'bg-purple-500' },
  ]);

  const [schedulerAlgorithm, setSchedulerAlgorithm] = useState<'fcfs' | 'sjf' | 'rr'>('fcfs');
  const [timeQuantum, setTimeQuantum] = useState<number>(3);

  // Compute Gantt Chart
  const calculateGantt = () => {
    if (schedulerAlgorithm === 'fcfs') {
      const sorted = [...processes].sort((a, b) => a.arrival - b.arrival);
      let currentTime = 0;
      const chart: { id: string; start: number; end: number; color: string }[] = [];
      const waitTimes: Record<string, number> = {};

      sorted.forEach(p => {
        if (currentTime < p.arrival) {
          currentTime = p.arrival;
        }
        const start = currentTime;
        const end = currentTime + p.burst;
        chart.push({ id: p.id, start, end, color: p.color });
        waitTimes[p.id] = start - p.arrival;
        currentTime = end;
      });

      const avgWait = Object.values(waitTimes).reduce((a, b) => a + b, 0) / sorted.length;
      return { chart, avgWait: avgWait.toFixed(1), totalTime: currentTime };
    }

    if (schedulerAlgorithm === 'sjf') {
      // Non-preemptive Shortest Job First
      const pool = processes.map(p => ({ ...p }));
      let currentTime = 0;
      const chart: { id: string; start: number; end: number; color: string }[] = [];
      const waitTimes: Record<string, number> = {};

      while (pool.length > 0) {
        const available = pool.filter(p => p.arrival <= currentTime);
        if (available.length === 0) {
          // Jump to next arrival
          currentTime = Math.min(...pool.map(p => p.arrival));
          continue;
        }
        available.sort((a, b) => a.burst - b.burst);
        const nextProcess = available[0];
        const start = currentTime;
        const end = currentTime + nextProcess.burst;
        chart.push({ id: nextProcess.id, start, end, color: nextProcess.color });
        waitTimes[nextProcess.id] = start - nextProcess.arrival;
        currentTime = end;

        const idx = pool.findIndex(p => p.id === nextProcess.id);
        pool.splice(idx, 1);
      }

      const avgWait = Object.values(waitTimes).reduce((a, b) => a + b, 0) / processes.length;
      return { chart, avgWait: avgWait.toFixed(1), totalTime: currentTime };
    }

    // Round Robin
    const queue: { id: string; remaining: number; arrival: number; color: string }[] = [];
    const pool = processes.map(p => ({ ...p, remaining: p.burst }));
    let currentTime = 0;
    const chart: { id: string; start: number; end: number; color: string }[] = [];
    const completionTimes: Record<string, number> = {};

    let step = 0;
    while ((pool.some(p => p.remaining > 0) || queue.length > 0) && step < 100) {
      step++;
      // Admit newly arrived processes
      pool.forEach(p => {
        if (p.arrival <= currentTime && p.remaining > 0 && !queue.some(q => q.id === p.id)) {
          queue.push(p);
        }
      });

      if (queue.length === 0) {
        currentTime++;
        continue;
      }

      const current = queue.shift()!;
      const runTime = Math.min(current.remaining, timeQuantum);
      const start = currentTime;
      const end = currentTime + runTime;
      chart.push({ id: current.id, start, end, color: current.color });
      currentTime = end;
      current.remaining -= runTime;

      // Check for processes arriving during this quantum
      pool.forEach(p => {
        if (p.arrival > start && p.arrival <= currentTime && p.remaining > 0 && !queue.some(q => q.id === p.id) && p.id !== current.id) {
          queue.push(p);
        }
      });

      if (current.remaining > 0) {
        queue.push(current);
      } else {
        completionTimes[current.id] = currentTime;
      }
    }

    const waitTimes = processes.map(p => (completionTimes[p.id] || p.burst) - p.arrival - p.burst);
    const avgWait = (waitTimes.reduce((a, b) => a + b, 0) / processes.length).toFixed(1);

    return { chart, avgWait, totalTime: currentTime };
  };

  const ganttResult = calculateGantt();

  // --- 4. SQL SANDBOX STATE ---
  const [sqlQuery, setSqlQuery] = useState<string>('SELECT name, major, gpa FROM students WHERE gpa >= 3.7 ORDER BY gpa DESC;');
  const [sqlResult, setSqlResult] = useState<StudentRecord[]>(DEFAULT_SQL_STUDENTS.filter(s => s.gpa >= 3.7));
  const [sqlMessage, setSqlMessage] = useState<string>('Query executed successfully. 4 rows returned.');

  const runSqlSandbox = (queryToRun: string) => {
    const q = queryToRun.trim().toLowerCase();
    try {
      let filtered = [...DEFAULT_SQL_STUDENTS];

      // Major filters
      if (q.includes("major = 'computer science'") || q.includes('major="computer science"')) {
        filtered = filtered.filter(s => s.major === 'Computer Science');
      } else if (q.includes("major = 'cybersecurity'")) {
        filtered = filtered.filter(s => s.major === 'Cybersecurity');
      }

      // GPA filters
      if (q.includes('gpa > 3.8') || q.includes('gpa >= 3.8')) {
        filtered = filtered.filter(s => s.gpa >= 3.8);
      } else if (q.includes('gpa >= 3.7') || q.includes('gpa > 3.7')) {
        filtered = filtered.filter(s => s.gpa >= 3.7);
      } else if (q.includes('gpa >= 3.5')) {
        filtered = filtered.filter(s => s.gpa >= 3.5);
      }

      // Ordering
      if (q.includes('order by gpa desc')) {
        filtered.sort((a, b) => b.gpa - a.gpa);
      } else if (q.includes('order by name')) {
        filtered.sort((a, b) => a.name.localeCompare(b.name));
      }

      // Limit
      if (q.includes('limit 2')) {
        filtered = filtered.slice(0, 2);
      } else if (q.includes('limit 3')) {
        filtered = filtered.slice(0, 3);
      }

      setSqlResult(filtered);
      setSqlMessage(`Query returned ${filtered.length} rows.`);
    } catch {
      setSqlMessage('SQL Syntax Warning: Simulated engine supports SELECT, WHERE, ORDER BY, LIMIT.');
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      
      {/* Title & Introduction */}
      <div className="mb-8">
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
          Interactive Computer Science Simulators
        </h1>
        <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
          Hands-on conceptual sandboxes designed to make abstract hardware, network protocols, scheduling policies, and databases tangible.
        </p>
      </div>

      {/* Segmented Tool Switcher Buttons */}
      <div className="flex items-center gap-1 p-1 bg-slate-100 dark:bg-slate-800 rounded-xl mb-8 overflow-x-auto">
        <button
          onClick={() => setActiveTool('binary')}
          className={`flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-lg whitespace-nowrap transition-colors ${
            activeTool === 'binary'
              ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-white shadow-xs'
              : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
          }`}
        >
          <Binary className="w-4 h-4 text-blue-600" />
          Binary & Hex Bit Converter
        </button>

        <button
          onClick={() => setActiveTool('osi')}
          className={`flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-lg whitespace-nowrap transition-colors ${
            activeTool === 'osi'
              ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-white shadow-xs'
              : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
          }`}
        >
          <Network className="w-4 h-4 text-indigo-600" />
          OSI 7-Layer Protocol Explorer
        </button>

        <button
          onClick={() => setActiveTool('cpu')}
          className={`flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-lg whitespace-nowrap transition-colors ${
            activeTool === 'cpu'
              ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-white shadow-xs'
              : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
          }`}
        >
          <Cpu className="w-4 h-4 text-emerald-600" />
          CPU Process Scheduler
        </button>

        <button
          onClick={() => setActiveTool('sql')}
          className={`flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-lg whitespace-nowrap transition-colors ${
            activeTool === 'sql'
              ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-white shadow-xs'
              : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
          }`}
        >
          <Database className="w-4 h-4 text-amber-600" />
          SQL Query Sandbox
        </button>
      </div>

      {/* TOOL 1: BINARY CONVERTER */}
      {activeTool === 'binary' && (
        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 sm:p-8 space-y-8">
          <div>
            <h2 className="text-xl font-bold text-slate-900 dark:text-white">
              8-Bit Interactive Switch Board
            </h2>
            <p className="text-xs text-slate-500 mt-1">
              Toggle any bit switch below to see electrical binary representation (1/0) translate instantly to Decimal, Hexadecimal, and ASCII.
            </p>
          </div>

          {/* Bit Switches */}
          <div className="grid grid-cols-4 sm:grid-cols-8 gap-3 sm:gap-4">
            {bits.map((isOn, index) => {
              const weight = bitValues[index];
              return (
                <button
                  key={index}
                  onClick={() => toggleBit(index)}
                  className={`flex flex-col items-center justify-center p-4 rounded-xl border transition-all ${
                    isOn
                      ? 'bg-blue-600 text-white border-blue-600 shadow-md scale-105'
                      : 'bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:border-slate-300'
                  }`}
                >
                  <span className="text-[11px] font-mono opacity-80">2^{7 - index}</span>
                  <span className="text-xs font-semibold my-1">{weight}</span>
                  <span className="text-2xl font-bold font-mono">{isOn ? '1' : '0'}</span>
                  <span className="text-[10px] uppercase tracking-wider mt-1 opacity-75">
                    {isOn ? 'ON' : 'OFF'}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Results Display */}
          <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 pt-4 border-t border-slate-100 dark:border-slate-800">
            <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700">
              <span className="text-xs text-slate-500">Binary String</span>
              <p className="text-xl font-bold font-mono text-slate-900 dark:text-white mt-1 tracking-widest">
                {binaryString.slice(0, 4)} {binaryString.slice(4)}
              </p>
            </div>

            <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700">
              <span className="text-xs text-slate-500">Decimal (Base 10)</span>
              <p className="text-2xl font-bold font-mono text-blue-600 dark:text-blue-400 mt-1">
                {decimalValue}
              </p>
            </div>

            <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700">
              <span className="text-xs text-slate-500">Hexadecimal (Base 16)</span>
              <p className="text-xl font-bold font-mono text-emerald-600 dark:text-emerald-400 mt-1">
                {hexString}
              </p>
            </div>

            <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700">
              <span className="text-xs text-slate-500">ASCII Character</span>
              <p className="text-xl font-bold font-mono text-purple-600 dark:text-purple-400 mt-1">
                {asciiChar === 'Non-printable' ? 'N/A' : `'${asciiChar}'`}
              </p>
            </div>
          </div>

          {/* Quick Input Form */}
          <div className="flex flex-wrap items-center gap-3 pt-2">
            <span className="text-xs text-slate-600 dark:text-slate-400">Quick set decimal value:</span>
            <input
              type="number"
              min="0"
              max="255"
              value={decimalValue}
              onChange={(e) => setFromDecimal(parseInt(e.target.value) || 0)}
              className="w-24 px-3 py-1.5 text-xs font-mono bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-lg text-slate-900 dark:text-white"
            />
            <button
              onClick={() => setBits([false, false, false, false, false, false, false, false])}
              className="px-3 py-1.5 text-xs text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg border border-slate-200 dark:border-slate-700"
            >
              Reset to 0
            </button>
            <button
              onClick={() => setBits([true, true, true, true, true, true, true, true])}
              className="px-3 py-1.5 text-xs text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg border border-slate-200 dark:border-slate-700"
            >
              Set all 1s (255 / 0xFF)
            </button>
          </div>
        </div>
      )}

      {/* TOOL 2: OSI 7-LAYER EXPLORER */}
      {activeTool === 'osi' && (
        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 sm:p-8 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h2 className="text-xl font-bold text-slate-900 dark:text-white">
                OSI 7-Layer Protocol Explorer
              </h2>
              <p className="text-xs text-slate-500 mt-1">
                Click any layer in the protocol stack to inspect its Protocol Data Unit (PDU), hardware devices, and responsibilities.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* The Stack (Layers 7 down to 1) */}
            <div className="lg:col-span-5 space-y-2">
              {OSI_LAYERS_DATA.map((layer) => {
                const isSelected = layer.layerNumber === selectedLayerNum;
                return (
                  <button
                    key={layer.layerNumber}
                    onClick={() => setSelectedLayerNum(layer.layerNumber)}
                    className={`w-full flex items-center justify-between p-3.5 rounded-xl border text-left transition-all ${
                      isSelected
                        ? 'bg-blue-600 text-white border-blue-600 shadow-sm translate-x-1'
                        : 'bg-slate-50 dark:bg-slate-800/80 text-slate-800 dark:text-slate-200 border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <span className={`w-7 h-7 rounded-lg text-xs font-bold flex items-center justify-center font-mono ${
                        isSelected ? 'bg-white/20 text-white' : 'bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-300'
                      }`}>
                        L{layer.layerNumber}
                      </span>
                      <div>
                        <div className="font-semibold text-sm">{layer.name} Layer</div>
                        <div className={`text-xs ${isSelected ? 'text-blue-100' : 'text-slate-500 dark:text-slate-400'}`}>
                          PDU: {layer.pdu}
                        </div>
                      </div>
                    </div>
                    <ArrowRight className={`w-4 h-4 ${isSelected ? 'text-white' : 'text-slate-400'}`} />
                  </button>
                );
              })}
            </div>

            {/* Layer Detail Card */}
            <div className="lg:col-span-7 bg-slate-50 dark:bg-slate-800/50 rounded-xl border border-slate-200 dark:border-slate-700 p-6 space-y-5">
              <div className="flex items-center justify-between pb-3 border-b border-slate-200 dark:border-slate-700">
                <div>
                  <span className="text-xs font-semibold text-blue-600 dark:text-blue-400 uppercase tracking-wide">
                    Layer {currentLayer.layerNumber} Specification
                  </span>
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white mt-0.5">
                    {currentLayer.name} Layer
                  </h3>
                </div>
                <div className="text-right">
                  <span className="text-[11px] text-slate-400 uppercase">Unit of Data</span>
                  <div className="font-mono text-sm font-semibold text-slate-900 dark:text-white">
                    {currentLayer.pdu}
                  </div>
                </div>
              </div>

              {/* Responsibilities */}
              <div>
                <h4 className="text-xs font-semibold uppercase text-slate-700 dark:text-slate-300 mb-2">
                  Key Responsibilities
                </h4>
                <ul className="space-y-1.5 text-xs text-slate-600 dark:text-slate-300">
                  {currentLayer.responsibilities.map((r, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="text-blue-600 dark:text-blue-400 font-bold">•</span>
                      <span>{r}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Protocols & Devices */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-3 bg-white dark:bg-slate-900 rounded-lg border border-slate-200 dark:border-slate-700">
                  <span className="text-[11px] font-semibold text-slate-500 uppercase">Associated Protocols</span>
                  <div className="flex flex-wrap gap-1.5 mt-2">
                    {currentLayer.protocols.map((p, i) => (
                      <span key={i} className="text-xs font-mono text-slate-800 dark:text-slate-200">
                        {p}{i < currentLayer.protocols.length - 1 ? ' ·' : ''}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="p-3 bg-white dark:bg-slate-900 rounded-lg border border-slate-200 dark:border-slate-700">
                  <span className="text-[11px] font-semibold text-slate-500 uppercase">Hardware & Devices</span>
                  <div className="flex flex-wrap gap-1.5 mt-2">
                    {currentLayer.devices.map((d, i) => (
                      <span key={i} className="text-xs text-slate-800 dark:text-slate-200">
                        {d}{i < currentLayer.devices.length - 1 ? ' ·' : ''}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Real World Scenario */}
              <div className="p-3.5 bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-900/50 rounded-lg text-xs text-blue-900 dark:text-blue-300">
                <strong>Real-World Scenario:</strong> {currentLayer.example}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TOOL 3: CPU SCHEDULER SIMULATOR */}
      {activeTool === 'cpu' && (
        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 sm:p-8 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h2 className="text-xl font-bold text-slate-900 dark:text-white">
                CPU Process Scheduling Simulator
              </h2>
              <p className="text-xs text-slate-500 mt-1">
                Visualize how different operating system scheduling algorithms dispatch processes onto the CPU core over time.
              </p>
            </div>

            {/* Algorithm Selector */}
            <div className="flex items-center gap-1.5 p-1 bg-slate-100 dark:bg-slate-800 rounded-lg text-xs">
              <button
                onClick={() => setSchedulerAlgorithm('fcfs')}
                className={`px-3 py-1.5 rounded-md font-semibold ${
                  schedulerAlgorithm === 'fcfs'
                    ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-white shadow-xs'
                    : 'text-slate-600 dark:text-slate-400'
                }`}
              >
                FCFS
              </button>
              <button
                onClick={() => setSchedulerAlgorithm('sjf')}
                className={`px-3 py-1.5 rounded-md font-semibold ${
                  schedulerAlgorithm === 'sjf'
                    ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-white shadow-xs'
                    : 'text-slate-600 dark:text-slate-400'
                }`}
              >
                SJF (Non-preemptive)
              </button>
              <button
                onClick={() => setSchedulerAlgorithm('rr')}
                className={`px-3 py-1.5 rounded-md font-semibold ${
                  schedulerAlgorithm === 'rr'
                    ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-white shadow-xs'
                    : 'text-slate-600 dark:text-slate-400'
                }`}
              >
                Round Robin
              </button>
            </div>
          </div>

          {schedulerAlgorithm === 'rr' && (
            <div className="flex items-center gap-3 p-3 bg-slate-50 dark:bg-slate-800 rounded-lg text-xs text-slate-600 dark:text-slate-300">
              <span>Time Quantum (time slice):</span>
              <input
                type="number"
                min="1"
                max="10"
                value={timeQuantum}
                onChange={(e) => setTimeQuantum(Math.max(1, parseInt(e.target.value) || 1))}
                className="w-16 px-2 py-1 bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded font-mono"
              />
              <span className="text-slate-400">Smaller quantum means more responsive interactive UI, but higher context-switch overhead.</span>
            </div>
          )}

          {/* Process Table */}
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border border-slate-200 dark:border-slate-700 rounded-lg overflow-hidden">
              <thead className="bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300">
                <tr>
                  <th className="p-3">Process</th>
                  <th className="p-3">Arrival Time</th>
                  <th className="p-3">Burst Time (CPU cycles)</th>
                  <th className="p-3">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                {processes.map((proc, index) => (
                  <tr key={proc.id}>
                    <td className="p-3 font-semibold flex items-center gap-2">
                      <span className={`w-3 h-3 rounded-full ${proc.color}`}></span>
                      {proc.id}
                    </td>
                    <td className="p-3 font-mono">{proc.arrival} ms</td>
                    <td className="p-3">
                      <input
                        type="number"
                        min="1"
                        max="20"
                        value={proc.burst}
                        onChange={(e) => {
                          const val = Math.max(1, parseInt(e.target.value) || 1);
                          const next = [...processes];
                          next[index].burst = val;
                          setProcesses(next);
                        }}
                        className="w-20 px-2 py-1 bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded font-mono"
                      />
                    </td>
                    <td className="p-3 text-slate-400">
                      Edit burst to recalculate
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Gantt Chart Output */}
          <div className="space-y-3 pt-2">
            <div className="flex items-center justify-between">
              <h4 className="text-xs font-semibold uppercase text-slate-700 dark:text-slate-300">
                Gantt Chart Execution Timeline
              </h4>
              <span className="text-xs font-bold text-blue-600 dark:text-blue-400">
                Average Waiting Time: {ganttResult.avgWait} ms
              </span>
            </div>

            {/* Timeline Bars */}
            <div className="flex h-12 w-full rounded-lg overflow-hidden border border-slate-300 dark:border-slate-700 bg-slate-100 dark:bg-slate-800">
              {ganttResult.chart.map((block, idx) => {
                const duration = block.end - block.start;
                const pct = (duration / (ganttResult.totalTime || 1)) * 100;
                return (
                  <div
                    key={idx}
                    style={{ width: `${pct}%` }}
                    className={`${block.color} text-white flex flex-col items-center justify-center font-mono text-xs font-bold relative group border-r border-white/20`}
                    title={`${block.id}: ${block.start}ms -> ${block.end}ms`}
                  >
                    <span>{block.id}</span>
                    <span className="text-[10px] font-normal opacity-85">{duration}ms</span>
                  </div>
                );
              })}
            </div>

            {/* Time labels below Gantt chart */}
            <div className="flex justify-between text-[11px] font-mono text-slate-400">
              <span>0 ms</span>
              <span>{ganttResult.totalTime} ms Total Execution</span>
            </div>
          </div>
        </div>
      )}

      {/* TOOL 4: SQL QUERY SANDBOX */}
      {activeTool === 'sql' && (
        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 sm:p-8 space-y-6">
          <div>
            <h2 className="text-xl font-bold text-slate-900 dark:text-white">
              Interactive SQL Sandbox
            </h2>
            <p className="text-xs text-slate-500 mt-1">
              Query an in-memory database of student records using SQL commands. Try filtering by GPA or major.
            </p>
          </div>

          {/* Pre-made query buttons */}
          <div className="flex flex-wrap gap-2 text-xs">
            <span className="text-slate-500 self-center">Example queries:</span>
            <button
              onClick={() => {
                const q = 'SELECT * FROM students WHERE gpa >= 3.8;';
                setSqlQuery(q);
                runSqlSandbox(q);
              }}
              className="px-2.5 py-1 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 rounded font-mono text-slate-700 dark:text-slate-300"
            >
              GPA &gt;= 3.8
            </button>
            <button
              onClick={() => {
                const q = "SELECT * FROM students WHERE major = 'Computer Science';";
                setSqlQuery(q);
                runSqlSandbox(q);
              }}
              className="px-2.5 py-1 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 rounded font-mono text-slate-700 dark:text-slate-300"
            >
              CS Majors
            </button>
            <button
              onClick={() => {
                const q = 'SELECT * FROM students ORDER BY gpa DESC LIMIT 3;';
                setSqlQuery(q);
                runSqlSandbox(q);
              }}
              className="px-2.5 py-1 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 rounded font-mono text-slate-700 dark:text-slate-300"
            >
              Top 3 by GPA
            </button>
          </div>

          {/* Query Input Box */}
          <div className="space-y-2">
            <textarea
              rows={3}
              value={sqlQuery}
              onChange={(e) => setSqlQuery(e.target.value)}
              className="w-full p-3 font-mono text-xs bg-slate-950 text-slate-100 rounded-xl border border-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="SELECT * FROM students WHERE ..."
            />
            <div className="flex items-center justify-between">
              <span className="text-xs text-slate-500">{sqlMessage}</span>
              <button
                onClick={() => runSqlSandbox(sqlQuery)}
                className="flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-blue-600 hover:bg-blue-700 rounded-lg transition-colors"
              >
                <Play className="w-3.5 h-3.5" />
                Run Query
              </button>
            </div>
          </div>

          {/* Result Table */}
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden">
              <thead className="bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300">
                <tr>
                  <th className="p-3 font-mono">id</th>
                  <th className="p-3 font-mono">name</th>
                  <th className="p-3 font-mono">major</th>
                  <th className="p-3 font-mono">gpa</th>
                  <th className="p-3 font-mono">credits</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {sqlResult.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="p-6 text-center text-slate-400">
                      No records matched your SQL filter criteria.
                    </td>
                  </tr>
                ) : (
                  sqlResult.map((st) => (
                    <tr key={st.id} className="hover:bg-slate-50/50 dark:hover:bg-slate-800/40">
                      <td className="p-3 font-mono text-slate-500">{st.id}</td>
                      <td className="p-3 font-semibold text-slate-900 dark:text-white">{st.name}</td>
                      <td className="p-3 text-slate-600 dark:text-slate-300">{st.major}</td>
                      <td className="p-3 font-mono font-bold text-blue-600 dark:text-blue-400">{st.gpa.toFixed(2)}</td>
                      <td className="p-3 font-mono text-slate-500">{st.credits}</td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

    </div>
  );
};
