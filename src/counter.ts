/**
 * 🛡️ NZ-SHIELD: Institutional Node Counter
 * Standard utility for managing local state increments within UI elements.
 */

export function setupCounter(element: HTMLButtonElement) {
  let counter = 0;

  const setCounter = (count: number) => {
    counter = count;
    
    // 💎 Applying Institutional typography and formatting to the button inner state
    element.innerHTML = `
      <span class="flex items-center gap-3">
        <span class="opacity-40 italic font-black uppercase tracking-widest text-[10px]">Active Pulse:</span>
        <span class="text-yellow-500 font-mono font-black">${counter}</span>
      </span>
    `;
  };

  // 📡 Direct Handshake: Incrementing the local node pulse
  element.addEventListener('click', () => {
    // Optional: Add a subtle haptic-like scale effect via JS if not using Framer Motion here
    element.style.transform = 'scale(0.98)';
    setTimeout(() => { element.style.transform = 'scale(1)'; }, 100);
    
    setCounter(counter + 1);
  });

  // Initial Boot Sequence
  setCounter(0);
}