/**
 * Verification test for #3665: zodToJsonSchema must produce non-empty inputSchema
 * for all server-gitlab tools.
 *
 * Run: node test-schema-output.mjs
 * Expects: all schemas have type "object" with at least one property.
 */

import { zodToJsonSchema } from 'zod-to-json-schema';
import {
  CreateOrUpdateFileSchema,
  SearchRepositoriesSchema,
  CreateRepositorySchema,
  GetFileContentsSchema,
  PushFilesSchema,
  CreateIssueSchema,
  CreateMergeRequestSchema,
  ForkRepositorySchema,
  CreateBranchSchema,
} from './dist/schemas.js';

const schemas = {
  CreateOrUpdateFileSchema,
  SearchRepositoriesSchema,
  CreateRepositorySchema,
  GetFileContentsSchema,
  PushFilesSchema,
  CreateIssueSchema,
  CreateMergeRequestSchema,
  ForkRepositorySchema,
  CreateBranchSchema,
};

let failures = 0;

for (const [name, schema] of Object.entries(schemas)) {
  const json = zodToJsonSchema(schema);

  const hasType = json.type === 'object';
  const hasProperties = json.properties && Object.keys(json.properties).length > 0;

  if (!hasType || !hasProperties) {
    console.error(`FAIL: ${name} -> ${JSON.stringify(json)}`);
    failures++;
  } else {
    console.log(`PASS: ${name} (${Object.keys(json.properties).length} properties)`);
  }
}

if (failures > 0) {
  console.error(`\n${failures} schema(s) produced empty output — zod version conflict likely present`);
  process.exit(1);
} else {
  console.log(`\nAll ${Object.keys(schemas).length} schemas produce valid JSON Schema output`);
  process.exit(0);
}
