export const MESSAGE_ATTACHMENT_BUCKET = 'message-attachments';
export const MESSAGE_ATTACHMENT_MAX_BYTES = 20 * 1024 * 1024;

/** File types the private attachment storage accepts. */
const ACCEPTED_CONTENT_TYPES = new Set([
  'image/jpeg', 'image/png', 'image/jpg', 'image/gif', 'image/webp',
  'video/mp4', 'video/quicktime', 'video/webm',
  'audio/mpeg', 'audio/wav', 'audio/webm',
  'application/pdf', 'application/msword',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
  'application/vnd.ms-excel',
  'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
  'application/vnd.ms-powerpoint',
  'application/vnd.openxmlformats-officedocument.presentationml.presentation',
  'text/plain', 'text/csv', 'application/zip', 'application/x-rar-compressed', 'application/json',
]);

const CONTENT_TYPE_BY_EXTENSION: Record<string, string> = {
  jpg: 'image/jpeg', jpeg: 'image/jpeg', png: 'image/png', gif: 'image/gif', webp: 'image/webp',
  mp4: 'video/mp4', mov: 'video/quicktime', webm: 'video/webm',
  mp3: 'audio/mpeg', wav: 'audio/wav',
  pdf: 'application/pdf', doc: 'application/msword',
  docx: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
  xls: 'application/vnd.ms-excel',
  xlsx: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
  ppt: 'application/vnd.ms-powerpoint',
  pptx: 'application/vnd.openxmlformats-officedocument.presentationml.presentation',
  txt: 'text/plain', csv: 'text/csv', zip: 'application/zip', rar: 'application/x-rar-compressed',
  json: 'application/json',
};

const UUID_PATTERN = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

export const getFileExtension = (name: string) => {
  const match = /\.([a-z0-9]+)$/i.exec(name.trim());
  return match ? match[1].toLowerCase() : '';
};

/**
 * Returns the content type to store a file under, or null when the file type
 * is not accepted. Phones often report documents with an empty or generic
 * type, so the file extension is used as a fallback.
 */
export const resolveAttachmentContentType = (file: { name: string; type?: string | null }): string | null => {
  const reported = (file.type ?? '').split(';')[0].trim().toLowerCase();
  if (ACCEPTED_CONTENT_TYPES.has(reported)) return reported;
  return CONTENT_TYPE_BY_EXTENSION[getFileExtension(file.name)] ?? null;
};

/**
 * Attachments are stored under the conversation they belong to. Storage access
 * rules only let participants of that conversation save or open the file.
 */
export const buildAttachmentPath = (conversationId: string, userId: string, fileName: string): string | null => {
  if (!UUID_PATTERN.test(conversationId) || !userId) return null;
  return `${conversationId}/${userId}/${fileName}`;
};
