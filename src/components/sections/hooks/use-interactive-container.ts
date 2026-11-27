import { createRef, useEffect, useState } from "react";

// Makes a whole card behave like its main link: clicking anywhere opens the
// link, and hovering adds an `active` class for styling. Hover deliberately
// does not move keyboard focus, so the focus ring only appears for keyboard
// users.
function useInteractiveContainer() {
  const [isHover, setIsHover] = useState(false);
  const containerRef = createRef<HTMLDivElement>();
  const linkRef = createRef<HTMLAnchorElement>();

  function handleClick(event: any) {
    if (event.target.closest('a')) return;
    linkRef.current!.click();
  }

  function handleHover(event: any, newIsHover: boolean) {
    // Hovering a secondary link inside the card highlights that link instead
    const hoveredLink = event.target.closest('a');
    if (newIsHover && hoveredLink && hoveredLink !== linkRef.current) {
      setIsHover(false);
      return;
    }

    setIsHover(newIsHover);
  }

  useEffect(() => {
    containerRef.current?.classList.toggle('active', isHover);
  }, [isHover, containerRef])

  return {
    containerRef,
    linkRef,
    handleClick,
    handleHover,
  }
}

export default useInteractiveContainer;
