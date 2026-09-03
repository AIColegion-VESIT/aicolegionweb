// src/components/SplitTextEventCard.jsx
// Backwards-compatible wrapper delegating to SplitTextReveal

import SplitTextReveal from './SplitTextReveal';

const SplitTextEventCard = (props) => {
  return <SplitTextReveal {...props} />;
};

export default SplitTextEventCard;
