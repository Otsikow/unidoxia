import { useCallback, useEffect, useMemo, useState } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { MESSAGE_ATTACHMENT_BUCKET } from '@/lib/messaging/attachments';
import type { Message, MessageAttachment } from '@/types/messaging';

const LINK_LIFETIME_SECONDS = 60 * 60;
const RETRY_AFTER_MS = 60 * 1000;

type CachedLink = { url: string | null; expiresAt: number };
const cache = new Map<string, CachedLink>();
const inFlight = new Set<string>();

const freshLink = (path: string) => {
  const entry = cache.get(path);
  return entry && entry.expiresAt > Date.now() ? entry : undefined;
};

/** Lets the sender see a file they just attached without waiting for a link. */
export const primeAttachmentUrl = (path: string, url: string) => {
  cache.set(path, { url, expiresAt: Date.now() + (LINK_LIFETIME_SECONDS - 300) * 1000 });
};

export interface ResolvedAttachmentUrl {
  url: string | null;
  /** True while a private link is still being prepared. */
  pending: boolean;
}

/**
 * Attachments live in private storage, so each one is opened through a
 * short-lived link that only conversation participants can obtain.
 */
export function useMessageAttachmentUrls(messages: Message[]) {
  const [, setVersion] = useState(0);

  const paths = useMemo(() => {
    const found = new Set<string>();
    for (const message of messages) {
      for (const attachment of message.attachments ?? []) {
        if (attachment?.storage_path) found.add(attachment.storage_path);
      }
    }
    return Array.from(found).sort();
  }, [messages]);
  const pathsKey = paths.join('|');

  useEffect(() => {
    const missing = paths.filter((path) => !freshLink(path) && !inFlight.has(path));
    if (missing.length === 0) return;
    let active = true;
    missing.forEach((path) => inFlight.add(path));

    supabase.storage
      .from(MESSAGE_ATTACHMENT_BUCKET)
      .createSignedUrls(missing, LINK_LIFETIME_SECONDS)
      .then(({ data, error }) => {
        const now = Date.now();
        const byPath = new Map((data ?? []).map((item) => [item.path, item]));
        for (const path of missing) {
          const item = byPath.get(path);
          const url = !error && item && !item.error && item.signedUrl ? item.signedUrl : null;
          cache.set(path, {
            url,
            expiresAt: now + (url ? (LINK_LIFETIME_SECONDS - 300) * 1000 : RETRY_AFTER_MS),
          });
        }
      })
      .catch(() => {
        const now = Date.now();
        missing.forEach((path) => cache.set(path, { url: null, expiresAt: now + RETRY_AFTER_MS }));
      })
      .finally(() => {
        missing.forEach((path) => inFlight.delete(path));
        if (active) setVersion((value) => value + 1);
      });

    return () => {
      active = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathsKey]);

  return useCallback((attachment: MessageAttachment): ResolvedAttachmentUrl => {
    if (!attachment.storage_path) return { url: attachment.url || null, pending: false };
    const entry = freshLink(attachment.storage_path);
    return entry ? { url: entry.url, pending: false } : { url: null, pending: true };
  }, []);
}
