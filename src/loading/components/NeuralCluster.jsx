// src/loading/components/NeuralCluster.jsx
// Renders the responsive cluster artwork with CSS effects layered on top.
// On desktop the cluster sits right-of-center; on mobile it floats above the type.

import './NeuralCluster.css';
import clusterImg from '../../assets/loadingassets/bgcluster.png';

const NeuralCluster = ({ stage }) => {
  return (
    <div className="nc-root" aria-hidden="true">
      {/* Ambient dark radial vignette behind the image */}
      <div className="nc-vignette" />

      {/* Glow halo that pulses at peakState */}
      <div className={`nc-halo ${stage >= 5 ? 'nc-halo--pulse' : ''}`} />

      {/* The cluster image itself */}
      <img
        className="nc-image"
        src={clusterImg}
        alt=""
        draggable={false}
        fetchPriority="high"
      />

      {/* Scanline overlay — very subtle, adds depth */}
      <div className="nc-scanlines" />
    </div>
  );
};

export default NeuralCluster;
