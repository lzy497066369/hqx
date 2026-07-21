declare module 'pdf-parse' {
  interface PdfParseTextResult {
    text?: string;
  }

  function pdfParse(dataBuffer: Buffer): Promise<PdfParseTextResult>;

  class PDFParse {
    constructor(options: { data: Buffer | Uint8Array });
    destroy(): Promise<void>;
    getText(): Promise<PdfParseTextResult>;
  }

  export = pdfParse;
  export { PDFParse };
}
