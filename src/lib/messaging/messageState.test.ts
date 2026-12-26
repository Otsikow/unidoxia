import { describe, expect, it } from 'vitest';
import type { Message } from '@/types/messaging';
import { mergeMessages } from './messageState';
const message = (id: string, created_at: string): Message => ({id, created_at, content:'Thank you', conversation_id:'conversation', sender_id:'student', message_type:'text', attachments:[], reply_to_id:null, edited_at:null, deleted_at:null});
describe('reliable message identity and order', () => {
  it('keeps intentionally repeated text sent within ten seconds', () => {
    expect(mergeMessages([message('first','2026-12-26T00:00:00Z')],[message('second','2026-12-26T00:00:01Z')])).toHaveLength(2);
  });
  it('replaces the sending copy when its saved realtime echo arrives', () => {
    const pending = {...message('same','2026-12-26T00:00:00Z'),delivery_state:'sending' as const};
    const result=mergeMessages([pending],[{...pending,delivery_state:'sent'}]);
    expect(result).toHaveLength(1);expect(result[0].delivery_state).toBe('sent');
  });
  it('keeps chronological order when events arrive out of order', () => {
    expect(mergeMessages([message('later','2026-12-26T00:01:00Z')],[message('earlier','2026-12-26T00:00:00Z')]).map(m=>m.id)).toEqual(['earlier','later']);
  });
});
