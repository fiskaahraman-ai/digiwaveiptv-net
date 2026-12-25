'use client';
import { useState } from 'react';
import { waHref } from '@/data/site';

const devices = ['Fire TV Stick', 'Google TV or Android box', 'Samsung TV', 'LG TV', 'Apple TV or iPhone', 'MAG or Formuler box', 'Laptop'];
const faults = {
  'Black screen': ['Switch the decoder from hardware to software, or back.', 'Restart the device and open one channel.', 'Test a second channel group.'],
  'Login rejected': ['Copy server, username and password again, one field each.', 'Look for a space at the end.', 'Check the end date in your confirmation.'],
  'Empty channel list': ['Open another video app to test the internet.', 'Refresh the playlist in the player.', 'Restart the router, then the device.'],
  'Guide shows nothing': ['Set the device clock to automatic.', 'Run a manual guide update.', 'Clear the player cache.'],
  'Stutter or buffering': ['Try the same channel in FHD.', 'Use a cable or the 5 GHz band.', 'Pause downloads in the house.'],
};

export default function SignalCheck() {
  const [device, setDevice] = useState(devices[0]);
  const [fault, setFault] = useState('Black screen');
  const checks = faults[fault];
  return (
    <div className="dw-check">
      <div className="dw-pickers">
        <label>Your device<select value={device} onChange={(e) => setDevice(e.target.value)}>{devices.map((d) => <option key={d}>{d}</option>)}</select></label>
        <label>What you see<select value={fault} onChange={(e) => setFault(e.target.value)}>{Object.keys(faults).map((d) => <option key={d}>{d}</option>)}</select></label>
      </div>
      <ol>{checks.map((c) => <li key={c}>{c}</li>)}</ol>
      <a className="dw-btn" href={waHref(`Hello, device: ${device}. Problem: ${fault}. I tried: ${checks.join(' ')}`)} target="_blank" rel="noopener noreferrer">Send this to support</a>
    </div>
  );
}
