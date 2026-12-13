import { describe, expect, it } from 'vitest';
import {
  formatAttachmentsForPrompt,
  parsePromptWithAttachments,
  type UploadedAttachment
} from '../components/AttachmentStrip';

describe('Undo prompt attachment roundtrip', () => {
  it('restores image attachments, file attachments, and user text losslessly', () => {
    const original: UploadedAttachment[] = [
      {
        id: 'att-1',
        name: 'mockup.png',
        mimeType: 'image/png',
        filePath: 'C:\\Users\\demo\\.phasor\\attachments\\123-mockup.png',
        sizeBytes: 2048,
        isImage: true,
        previewUrl: 'data:image/png;base64,abc'
      },
      {
        id: 'att-2',
        name: 'spec.pdf',
        mimeType: 'application/pdf',
        filePath: '/home/demo/.phasor/attachments/456-spec.pdf',
        sizeBytes: 8192,
        isImage: false
      }
    ];

    const serialized = `${formatAttachmentsForPrompt(original)}请帮我根据这个设计稿和文档改一下页面`;
    const parsed = parsePromptWithAttachments(serialized);

    expect(parsed.text).toBe('请帮我根据这个设计稿和文档改一下页面');
    expect(parsed.attachments).toHaveLength(2);
    expect(parsed.attachments[0]).toMatchObject({
      name: 'mockup.png',
      filePath: 'C:\\Users\\demo\\.phasor\\attachments\\123-mockup.png',
      isImage: true
    });
    expect(parsed.attachments[0].previewUrl).toContain('123-mockup.png');
    expect(parsed.attachments[1]).toMatchObject({
      name: 'spec.pdf',
      filePath: '/home/demo/.phasor/attachments/456-spec.pdf',
      isImage: false,
      previewUrl: undefined
    });
  });
});
