import { useState, useEffect } from 'react';
import { LIVE_ACTIVITY, ACTIVITY_FEED_ITEMS } from '../data';

export function useLiveActivity() {
  const [items, setItems] = useState(ACTIVITY_FEED_ITEMS);

  useEffect(() => {
    let idx = 0;
    const timer = setInterval(() => {
      const msg = LIVE_ACTIVITY[idx % LIVE_ACTIVITY.length];
      const newItem = { ...msg, time: 'just now', id: Date.now() };
      setItems(prev => [newItem, ...prev.slice(0, 7)]);
      idx++;
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return items;
}
