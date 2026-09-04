// src/loading/components/NeuralCluster.jsx
// Renders the full-screen cluster artwork.
// All animation (opacity, scale, blur) is driven externally by the GSAP
// timeline in LoadingScreen.jsx — this component is purely structural.

import './NeuralCluster.css';
import clusterImg from '../../assets/loadingassets/bgcluster.png';

const NeuralCluster = () => (
  <div className="nc-root" aria-hidden="true">
    {/* Ambient glow halo — driven by GSAP + CSS animation at peak */}
    <div className="nc-halo" />

    {/* The cluster image — opacity/scale/blur driven by GSAP */}
    <img
      className="nc-image"
      src={clusterImg}
      alt=""
      draggable={false}
      fetchPriority="high"
      decoding="async"
    />

    {/* Subtle scanline texture for depth */}
    <div className="nc-scanlines" />
  </div>
);

export default NeuralCluster;
