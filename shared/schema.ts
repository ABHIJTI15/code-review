import { z } from "zod";

export const severityLevels = ["critical", "high", "medium", "low"] as const;
export type SeverityLevel = typeof severityLevels[number];

export const owaspCategories = [
  "A01:2021 - Broken Access Control",
  "A02:2021 - Cryptographic Failures",
  "A03:2021 - Injection",
  "A04:2021 - Insecure Design",
  "A05:2021 - Security Misconfiguration",
  "A06:2021 - Vulnerable Components",
  "A07:2021 - Authentication Failures",
  "A08:2021 - Software & Data Integrity",
  "A09:2021 - Logging Failures",
  "A10:2021 - Server-Side Request Forgery"
] as const;

export const vulnerabilitySchema = z.object({
  id: z.string(),
  severity: z.enum(severityLevels),
  category: z.enum(owaspCategories),
  title: z.string(),
  description: z.string(),
  filePath: z.string(),
  lineNumber: z.number(),
  codeSnippet: z.string(),
  suggestedFix: z.string().optional(),
  aiSuggestion: z.string().optional(),
});

export type Vulnerability = z.infer<typeof vulnerabilitySchema>;

export const scanRequestSchema = z.object({
  code: z.string(),
  language: z.enum(["python", "javascript"]),
  fileName: z.string().optional(),
});

export type ScanRequest = z.infer<typeof scanRequestSchema>;

export const scanResultSchema = z.object({
  id: z.string(),
  timestamp: z.string(),
  language: z.string(),
  fileName: z.string().optional(),
  vulnerabilities: z.array(vulnerabilitySchema),
  scanDuration: z.number(),
});

export type ScanResult = z.infer<typeof scanResultSchema>;
