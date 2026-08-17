'use client';

import dynamic from 'next/dynamic';

const DynamicMap = dynamic(() => import('./PropertyMap'), {
  ssr: false,
  loading: () => (
    <div className="w-full h-full min-h-[220px] rounded-lg bg-clear-day dark:bg-white/5 flex flex-col items-center justify-center text-nordic-muted border border-mosque/5 dark:border-white/10">
      <span className="material-icons animate-spin text-2xl text-mosque dark:text-primary mb-2">refresh</span>
      <span className="text-xs">Loading Map...</span>
    </div>
  ),
});

interface PropertyMapWrapperProps {
  latitude: number;
  longitude: number;
  title: string;
  location: string;
}

export default function PropertyMapWrapper(props: PropertyMapWrapperProps) {
  return <DynamicMap {...props} />;
}
