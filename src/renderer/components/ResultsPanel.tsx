import React from 'react';
import './ResultsPanel.css';

interface ResultsPanelProps {
  result: any;
}

export const ResultsPanel: React.FC<ResultsPanelProps> = ({ result }) => {
  if (!result) {
    return (
      <div className="results-panel glass-panel">
        <h2 className="panel-title">Discovery Results</h2>
        <div className="empty-state">
          <div className="empty-icon">🔍</div>
          <h3>No Results Yet</h3>
          <p>Start a Netdiscover scan to discover network hosts.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="results-panel glass-panel">
      <h2 className="panel-title">Discovery Results</h2>
      <div className="results-summary">
        <div className="summary-item">
          <strong>Status:</strong> <span className={`status-${result.status}`}>{result.status}</span>
        </div>
        {result.duration && (
          <div className="summary-item">
            <strong>Duration:</strong> {result.duration} seconds
          </div>
        )}
        {result.hosts && (
          <div className="summary-item">
            <strong>Hosts Discovered:</strong> {result.hosts.length}
          </div>
        )}
        <div className="summary-item">
          <strong>Mode:</strong> {result.mode}
        </div>
        <div className="summary-item">
          <strong>Network:</strong> {result.network}
        </div>
      </div>

      <div className="results-content">
        {result.hosts && result.hosts.length > 0 ? (
          <div className="hosts-section">
            <h3 style={{ color: '#00ffff', marginBottom: '15px' }}>Discovered Hosts</h3>
            <div className="hosts-list" style={{ maxHeight: '500px', overflowY: 'auto' }}>
              <table className="hosts-table" style={{ width: '100%', borderCollapse: 'collapse' }}>
                <thead>
                  <tr style={{ borderBottom: '1px solid rgba(0, 255, 255, 0.3)' }}>
                    <th style={{ padding: '10px', textAlign: 'left', color: '#00ffff' }}>IP Address</th>
                    <th style={{ padding: '10px', textAlign: 'left', color: '#00ffff' }}>MAC Address</th>
                    <th style={{ padding: '10px', textAlign: 'left', color: '#00ffff' }}>Hostname</th>
                    <th style={{ padding: '10px', textAlign: 'left', color: '#00ffff' }}>Vendor</th>
                    <th style={{ padding: '10px', textAlign: 'left', color: '#00ffff' }}>Last Seen</th>
                  </tr>
                </thead>
                <tbody>
                  {result.hosts.map((host: any, index: number) => (
                    <tr key={index} style={{ borderBottom: '1px solid rgba(0, 255, 255, 0.1)' }}>
                      <td style={{ padding: '10px' }}>{host.ip}</td>
                      <td style={{ padding: '10px', fontFamily: 'monospace' }}>{host.mac || 'N/A'}</td>
                      <td style={{ padding: '10px' }}>{host.hostname || 'N/A'}</td>
                      <td style={{ padding: '10px' }}>{host.vendor || 'N/A'}</td>
                      <td style={{ padding: '10px' }}>{new Date(host.lastSeen).toLocaleString()}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        ) : (
          <div className="empty-state">
            <div className="empty-icon">📡</div>
            <h3>No Hosts Discovered</h3>
            <p>No hosts were found on the network.</p>
          </div>
        )}
      </div>
    </div>
  );
};
