// Mock OCR: returns different placeholder texts based on selection size
// In a real app, this would call Tesseract.js or a cloud OCR API.

export function extractMockText(width: number, height: number): string {
  // Just for demonstration — simulate varied output
  const area = width * height;
  if (area < 5000) {
    return "Small text region.\nExample: 'Hello, world!'";
  } else if (area < 20000) {
    return "Medium text region.\n\nThe quick brown fox jumps over the lazy dog.\n1234567890";
  } else {
    return "Large text region.\n\nThis is a simulated OCR result.\nIn production, the actual text from your screenshot would appear here.\n\nLine 1\nLine 2\nLine 3";
  }
}
