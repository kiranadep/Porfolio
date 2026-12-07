import React from 'react';

export default function AuroraBackground() {
  return (
    <div className="aurora-stage" aria-hidden="true">
      <div className="aurora-blob aurora-blob--orange" />
      <div className="aurora-blob aurora-blob--magenta" />
      <div className="aurora-blob aurora-blob--indigo" />
      <div className="aurora-blob aurora-blob--teal" />
      <div className="aurora-grain" />
    </div>
  );
}
