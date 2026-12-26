import { describe, expect, it } from 'vitest';
import { buildAttachmentPath, resolveAttachmentContentType } from './attachments';

const conversationId = '11111111-2222-4333-8444-555555555555';

describe('message attachment storage', () => {
  it('stores files under the conversation so only its participants can open them', () => {
    expect(buildAttachmentPath(conversationId, 'user-1', 'a.pdf')).toBe(`${conversationId}/user-1/a.pdf`);
  });

  it('refuses to build a path without a saved conversation', () => {
    expect(buildAttachmentPath('pending-conversation', 'user-1', 'a.pdf')).toBeNull();
    expect(buildAttachmentPath(conversationId, '', 'a.pdf')).toBeNull();
  });

  it('accepts documents that phones report without a file type', () => {
    expect(resolveAttachmentContentType({ name: 'Transcript.PDF', type: '' })).toBe('application/pdf');
    expect(resolveAttachmentContentType({ name: 'cv.docx', type: 'application/octet-stream' }))
      .toBe('application/vnd.openxmlformats-officedocument.wordprocessingml.document');
    expect(resolveAttachmentContentType({ name: 'note.webm', type: 'audio/webm;codecs=opus' })).toBe('audio/webm');
  });

  it('rejects file types the storage does not accept', () => {
    expect(resolveAttachmentContentType({ name: 'setup.exe', type: 'application/x-msdownload' })).toBeNull();
    expect(resolveAttachmentContentType({ name: 'photo.heic', type: 'image/heic' })).toBeNull();
  });
});
