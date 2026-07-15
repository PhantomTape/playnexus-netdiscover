import React, { useState } from 'react';
import './ScanPanel.css';

interface ScanPanelProps {
  onScanStart: (options: any) => void;
  onScanStop: () => void;
  isScanning: boolean;
  progress: number;
}

export const ScanPanel: React.FC<ScanPanelProps> = ({ onScanStart, onScanStop, isScanning, progress }) => {
  const [network, setNetwork] = useState('192.168.1.0/24');
  const [interfaceName, setInterfaceName] = useState('');
  const [mode, setMode] = useState<'passive' | 'active'>('passive');
  const [timeout, setTimeout] = useState(30);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isScanning) {
      onScanStop();
    } else {
      onScanStart({
        network: network || undefined,
        interface: interfaceName || undefined,
        mode,
        timeout: timeout > 0 ? timeout : undefined
      });
    }
  };

  return (
    <div className="scan-panel glass-panel">
      <h2 className="panel-title">Netdiscover Configuration</h2>
      <form onSubmit={handleSubmit} className="scan-form">
        <div className="form-group">
          <label className="form-label">Network Range</label>
          <input type="text" value={network} onChange={(e) => setNetwork(e.target.value)} placeholder="192.168.1.0/24" className="glass-input neon-input" disabled={isScanning} />
        </div>
        <div className="form-group">
          <label className="form-label">Network Interface (optional)</label>
          <input type="text" value={interfaceName} onChange={(e) => setInterfaceName(e.target.value)} placeholder="eth0, wlan0, etc." className="glass-input neon-input" disabled={isScanning} />
        </div>
        <div className="form-group">
          <label className="form-label">Scan Mode</label>
          <select value={mode} onChange={(e) => setMode(e.target.value as 'passive' | 'active')} className="glass-input neon-input" disabled={isScanning}>
            <option value="passive">Passive (Listen only)</option>
            <option value="active">Active (ARP requests)</option>
          </select>
        </div>
        <div className="form-group">
          <label className="form-label">Timeout: {timeout}s</label>
          <input type="range" min="5" max="300" value={timeout} onChange={(e) => setTimeout(parseInt(e.target.value))} className="neon-slider" disabled={isScanning} />
        </div>
        {isScanning && (
          <div className="progress-container">
            <div className="progress-bar">
              <div className="progress-fill" style={{ width: `${progress}%` }}></div>
            </div>
            <span className="progress-text">{progress}%</span>
          </div>
        )}
        <button type="submit" className={`scan-button neon-button ${isScanning ? 'pulsing' : ''}`}>
          {isScanning ? 'Stop Discovery' : 'Start Netdiscover'}
        </button>
      </form>
    </div>
  );
};
