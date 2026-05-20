import { Injectable } from "@nestjs/common";

import type { InputPart } from "@agent/contracts/chat";

export interface NormalizedPartsResult {
  normalizedText: string;
  evidence: string[];
}

@Injectable()
export class MultimodalService {
  normalizeParts(parts: InputPart[]): NormalizedPartsResult {
    const normalizedText = parts
      .map((part) => {
        if (part.type === "text") {
          return part.text;
        }

        if (part.type === "image") {
          return `image:${part.fileUrl}`;
        }

        if (part.type === "audio") {
          return part.transcript ?? `audio:${part.fileUrl}`;
        }

        return "";
      })
      .filter((part) => part.length > 0)
      .join("\n");

    const evidence = parts
      .filter((part) => part.type !== "text")
      .map((part) => {
        const mimeType = part.mimeType ?? "unknown";
        return `${part.type}:${mimeType}:${part.fileUrl}`;
      });

    return {
      normalizedText,
      evidence,
    };
  }
}
