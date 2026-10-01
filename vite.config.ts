import { defineConfig } from "vitest/config";

import {
  C4ModelWriter,
} from "@oselvar/c4/vitest";

import {
  toStructurizr,
} from "@oselvar/c4/generators";


export default defineConfig({
  test: {
    isolate: false,
    fileParallelism: false,

    setupFiles: [
      C4ModelWriter.setupFile,
    ],

    reporters: [
      "default",

      new C4ModelWriter(
        (params) => ({
          file: "architecture/generated/workspace.dsl",
          content: toStructurizr(
            params.model,
          ),
        }),
      ),
    ],
  },
});