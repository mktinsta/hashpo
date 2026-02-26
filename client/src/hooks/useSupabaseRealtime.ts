import { useEffect, useState } from "react";
import { createClient } from "@supabase/supabase-js";

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

const supabase = createClient(supabaseUrl, supabaseAnonKey);

/**
 * Hook for subscribing to Supabase Realtime updates
 * Supports price_history, activity_feed, and shares tables
 */
export function useSupabaseRealtime<T>(
  table: "priceHistory" | "activityFeed" | "shares",
  filter?: { column: string; value: any }
) {
  const [data, setData] = useState<T[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    setIsLoading(true);

    // Subscribe to Realtime changes
    const channel = supabase
      .channel(`${table}-changes`)
      .on(
        "postgres_changes",
        {
          event: "*",
          schema: "public",
          table,
          ...(filter && {
            filter: `${filter.column}=eq.${filter.value}`,
          }),
        },
        (payload) => {
          if (payload.eventType === "INSERT") {
            setData((prev) => [payload.new as T, ...prev]);
          } else if (payload.eventType === "UPDATE") {
            setData((prev) =>
              prev.map((item: any) =>
                item.id === payload.new.id ? (payload.new as T) : item
              )
            );
          } else if (payload.eventType === "DELETE") {
            setData((prev) =>
              prev.filter((item: any) => item.id !== payload.old.id)
            );
          }
        }
      )
      .subscribe((status) => {
        if (status === "SUBSCRIBED") {
          setIsLoading(false);
        } else if (status === "CHANNEL_ERROR") {
          setError(new Error("Failed to subscribe to Realtime"));
          setIsLoading(false);
        }
      });

    return () => {
      supabase.removeChannel(channel);
    };
  }, [table, filter]);

  return { data, isLoading, error };
}

/**
 * Hook for subscribing to price changes in real-time
 */
export function usePriceRealtime(videoId: number) {
  return useSupabaseRealtime("priceHistory", {
    column: "videoId",
    value: videoId,
  });
}

/**
 * Hook for subscribing to activity feed in real-time
 */
export function useActivityFeedRealtime() {
  return useSupabaseRealtime("activityFeed");
}

/**
 * Hook for subscribing to share ownership changes in real-time
 */
export function useSharesRealtime(userId: number) {
  return useSupabaseRealtime("shares", {
    column: "userId",
    value: userId,
  });
}
