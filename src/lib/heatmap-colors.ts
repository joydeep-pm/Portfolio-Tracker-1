// Utility to determine heat map cell colors based on performance value

export interface CellColors {
  bg: string;
  border: string;
  text: string;
  fontWeight: 'bold' | 'black';
}

export function getPerformanceColors(value: number): CellColors {
  // Negative values (red scale)
  if (value <= -15) {
    return {
      bg: '#f43f5e',
      border: '#e11d48',
      text: 'white',
      fontWeight: 'black'
    };
  } else if (value <= -10) {
    return {
      bg: '#fb7185',
      border: '#f43f5e',
      text: 'white',
      fontWeight: 'bold'
    };
  } else if (value <= -5) {
    return {
      bg: '#fda4af',
      border: '#fb7185',
      text: '#881337',
      fontWeight: 'bold'
    };
  } else if (value < -1) {
    return {
      bg: '#fecdd3',
      border: '#fda4af',
      text: '#881337',
      fontWeight: 'bold'
    };
  }
  
  // Near zero
  if (value >= -1 && value <= 1) {
    return {
      bg: '#1f2937',
      border: '#374151',
      text: '#9ca3af',
      fontWeight: 'bold'
    };
  }
  
  // Positive values
  if (value > 20) {
    return {
      bg: '#10b981',
      border: '#059669',
      text: 'white',
      fontWeight: 'black'
    };
  } else if (value > 10) {
    return {
      bg: '#34d399',
      border: '#10b981',
      text: 'white',
      fontWeight: 'bold'
    };
  } else if (value > 5) {
    return {
      bg: '#6ee7b7',
      border: '#34d399',
      text: '#064e3b',
      fontWeight: 'bold'
    };
  } else {
    return {
      bg: '#a7f3d0',
      border: '#6ee7b7',
      text: '#064e3b',
      fontWeight: 'bold'
    };
  }
}
