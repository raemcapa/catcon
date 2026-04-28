import React, { useState } from 'react';
import { ResponsiveContainer, PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, Tooltip, LineChart, Line, CartesianGrid } from 'recharts';
import { Monitor, Server, Laptop, Smartphone, Rocket } from 'lucide-react';
import './index.css';

const RADIAN = Math.PI / 180;
const dataProgress = [
  { name: 'Avance', value: 96.2, color: '#00FF66' },
  { name: 'Restante', value: 3.8, color: '#2B2F42' },
];

const dataCountry = [
  { name: 'Canada', value: 89 },
  { name: 'EAU', value: 10 },
  { name: 'Mexico', value: 177 },
  { name: 'Peru', value: 71 },
  { name: 'Bolivia', value: 5 },
  { name: 'Colombia', value: 177 },
];

const dataMonthly = [
  { month: '01', value: 10 },
  { month: '02', value: 12 },
  { month: '03', value: 8 },
  { month: '04', value: 15 },
  { month: '05', value: 18 },
  { month: '06', value: 14 },
  { month: '07', value: 25 },
  { month: '08', value: 22 },
  { month: '09', value: 10 },
  { month: '10', value: 20 },
  { month: '11', value: 30 },
  { month: '12', value: 12 },
];

const mockSellers = [
  { id: 1, name: 'Bruno Diaz', sales: 1333, pct: 156 },
  { id: 2, name: 'Marcia Torres', sales: 1157, pct: 103 },
  { id: 3, name: 'Elias Fernández', sales: 985, pct: 77 },
  { id: 4, name: 'Monica Santos', sales: 909, pct: 55 },
  { id: 5, name: 'Danna Alvarez', sales: 750, pct: 29 },
  { id: 6, name: 'Erik Avila', sales: 514, pct: 95, active: true },
];

const years = ['2020', '2021'];
const months = ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic'];

function App() {
  const [activeYear, setActiveYear] = useState('2021');
  const [activeMonth, setActiveMonth] = useState('dic');

  return (
    <div className="app-container">
      {/* Sidebar */}
      <aside className="sidebar">
        <div className="brand">LOGAN EXCEL</div>
        
        <div className="profile">
          <img src="https://i.pravatar.cc/150?u=erik" alt="Erik Avila" className="profile-img" />
          <div className="profile-name">Erik Avila</div>
        </div>

        <div className="filters-grid">
          {[1,2,3,4,5,6].map(n => (
            <button key={n} className={`filter-btn ${n === 4 ? 'active' : ''}`}>{n}</button>
          ))}
        </div>

        <div className="filters-grid" style={{ gridTemplateColumns: '1fr 1fr' }}>
          {years.map(y => (
            <button key={y} 
              className={`filter-btn ${y === activeYear ? 'active' : ''}`}
              onClick={() => setActiveYear(y)}
            >{y}</button>
          ))}
        </div>

        <div className="filters-grid" style={{ gridTemplateColumns: '1fr 1fr' }}>
           {months.map(m => (
            <button key={m} 
              className={`filter-btn ${m === activeMonth ? 'active' : ''}`}
              onClick={() => setActiveMonth(m)}
            >{m}</button>
          ))}
        </div>

        <div className="products-title">Productos</div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          {[
            { icon: <Monitor size={20} />, w: '100%' },
            { icon: <Server size={20} />, w: '80%' },
            { icon: <Laptop size={20} />, w: '60%' },
            { icon: <Smartphone size={20} />, w: '40%' },
            { icon: <Rocket size={20} />, w: '20%' },
          ].map((item, idx) => (
            <div key={idx} style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <div style={{ opacity: 0.8 }}>{item.icon}</div>
              <div style={{ height: '12px', background: 'white', width: item.w, borderRadius: '2px' }}></div>
            </div>
          ))}
        </div>
      </aside>

      {/* Main Content */}
      <main className="main-content">
        <div className="header">
           <h1>DASHBOARD <b>VENDEDORES</b></h1>
           <div className="date-display">Diciembre - 2021</div>
        </div>

        <div className="dashboard-top">
          {/* Meta & % Avance */}
          <div className="card">
            <div className="card-title">Meta</div>
            <div className="card-amount">$534</div>
            <div className="progress-ring">
               <ResponsiveContainer width="100%" height={250}>
                  <PieChart>
                    <Pie
                      data={dataProgress}
                      innerRadius={80}
                      outerRadius={100}
                      startAngle={220}
                      endAngle={-40}
                      dataKey="value"
                      stroke="none"
                      cornerRadius={10}
                    >
                      {dataProgress.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                  </PieChart>
               </ResponsiveContainer>
               <div className="progress-text">96.2%</div>
            </div>
            <div className="progress-label">% Avance</div>
          </div>

          {/* Ventas */}
          <div className="card highlight">
            <div className="card-title">Ventas</div>
            <div className="sales-list">
               <div className="sales-item">
                  <div className="sales-item-bullet filled"></div>
                  <div className="sales-val">$514</div>
                  <div className="sales-desc">diciembre</div>
                  <div className="sales-pct">9%</div>
               </div>
               <div className="sales-item">
                  <div className="sales-item-bullet"></div>
                  <div className="sales-val">$1,361</div>
                  <div className="sales-desc">noviembre</div>
                  <div className="sales-pct">23%</div>
               </div>
               <div className="sales-item">
                  <div className="sales-item-bullet"></div>
                  <div className="sales-val">$855</div>
                  <div className="sales-desc">octubre</div>
                  <div className="sales-pct">15%</div>
               </div>
            </div>
          </div>

          {/* País */}
          <div className="card">
             <div className="card-title">País</div>
             <div style={{ flexGrow: 1, height: '250px' }}>
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={dataCountry} margin={{ top: 20, right: 0, left: -20, bottom: 0 }}>
                    <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#8E95AF', fontSize: 12, angle: -90, dx: -5, dy: 15}} height={60} />
                    <YAxis axisLine={false} tickLine={false} tick={false} />
                    <Tooltip cursor={{fill: 'rgba(255,255,255,0.05)'}} contentStyle={{background: '#2B2F42', border: 'none', color: '#fff'}} />
                    <Bar dataKey="value" fill="#FF3366" radius={[4, 4, 0, 0]}>
                      {
                        dataCountry.map((entry, index) => (
                          // Mocking the labels on top
                          <Cell key={`cell-${index}`} fill="#FF3366" />
                        ))
                      }
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
             </div>
          </div>
        </div>

        <div className="dashboard-bottom">
           {/* Line Chart */}
           <div className="card">
              <div className="card-title">Mensual</div>
              <div style={{ flexGrow: 1, height: '200px' }}>
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={dataMonthly}>
                    <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{fill: '#8E95AF', fontSize: 12}} />
                    <Tooltip cursor={{fill: 'rgba(255,255,255,0.05)'}} contentStyle={{background: '#2B2F42', border: 'none', color: '#fff'}} />
                    <Line type="monotone" dataKey="value" stroke="#FF3366" strokeWidth={3} dot={{r: 4, fill: '#FF3366'}} activeDot={{r: 6}} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
           </div>

           {/* Ranking */}
           <div className="card table-container" style={{ padding: '24px' }}>
              <table className="ranking-table">
                <thead>
                  <tr>
                    <th></th>
                    <th className="col-name" style={{textAlign: 'left'}}>Ventas</th>
                    <th className="col-pct">% Avance</th>
                  </tr>
                </thead>
                <tbody>
                  {mockSellers.map((s) => (
                    <tr key={s.id} className={s.active ? 'active' : ''}>
                      <td className="col-rank">{s.id}</td>
                      <td className="col-name">{s.name}</td>
                      <td className="col-sales">${s.sales.toLocaleString()}</td>
                      <td className="col-pct">{s.pct}%</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <div className="big-number">#6</div>
           </div>
        </div>
      </main>
    </div>
  );
}

export default App;
