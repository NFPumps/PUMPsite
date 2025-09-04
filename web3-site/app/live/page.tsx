"use client";
import { useState } from 'react';
import { useCreateStream, Broadcast, Player } from '@livepeer/react';
import Header from '@/components/Header';

export default function LivePage() {
  const [streamName, setStreamName] = useState('My Live Show');
  const { mutate: createStream, data: stream } = useCreateStream({ name: streamName });

  return (
    <>
      <Header />
      <main className="p-6 grid gap-6 lg:grid-cols-2">
        <section className="space-y-3">
          <h2 className="text-xl font-semibold">Start a stream</h2>
          <input
            className="px-3 py-2 bg-neutral-900 rounded"
            value={streamName}
            onChange={(e) => setStreamName(e.target.value)}
          />
          <button
            onClick={() => createStream?.()}
            className="px-3 py-2 rounded bg-green-600 hover:bg-green-500"
          >
            Create stream
          </button>
          {stream?.streamKey && (
            <div className="space-y-3">
              <div className="text-sm opacity-80">Stream Key: {stream.streamKey}</div>
              <Broadcast
                streamKey={stream.streamKey}
                ingestUrl={stream.rtmpIngestUrl}
                controls
              />
            </div>
          )}
        </section>
        <section className="space-y-3">
          <h2 className="text-xl font-semibold">Player</h2>
          {stream?.playbackId ? (
            <Player
              title={stream.name || 'New stream'}
              playbackId={stream.playbackId}
              autoPlay
              muted
            />
          ) : (
            <div className="opacity-70">Create a stream to get a player.</div>
          )}
        </section>
      </main>
    </>
  );
}