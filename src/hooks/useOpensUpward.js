import { useLayoutEffect, useRef, useState } from 'react';

// A row's menu opens downwards, unless that would put it under the phone's bottom bar or
// off the screen and there is room above. Put the returned ref on the menu; its parent
// must be the wrapper that also holds the button.
export default function useOpensUpward(open) {
  const menuRef = useRef(null);
  const [upward, setUpward] = useState(false);

  // Before paint, so the menu is never seen in the wrong place
  useLayoutEffect(() => {
    if (!open) {
      setUpward(false);
      return;
    }
    const menu = menuRef.current;
    const bar = document.querySelector('[data-bottom-bar]')?.getBoundingClientRect();
    // The bar is hidden on wider screens, where it measures nothing
    const floor = bar?.height ? bar.top : window.innerHeight;
    const { bottom, height } = menu.getBoundingClientRect();
    const roomAbove = menu.parentElement.getBoundingClientRect().top;
    setUpward(bottom > floor && roomAbove >= height);
  }, [open]);

  return [menuRef, upward];
}
