import { Server } from "@modelcontextprotocol/sdk/server/index.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import {
  CallToolRequestSchema,
  ErrorCode,
  ListToolsRequestSchema,
  McpError,
} from "@modelcontextprotocol/sdk/types.js";
import vm from "node:vm";

const server = new Server(
  {
    name: "vibe-ide-execute-code",
    version: "1.0.0",
  },
  {
    capabilities: {
      tools: {},
    },
  }
);

// Define tools
server.setRequestHandler(ListToolsRequestSchema, async () => {
  return {
    tools: [
      {
        name: "execute_code",
        description: "Executes JavaScript code in a safe sandbox and returns the stdout and result.",
        inputSchema: {
          type: "object",
          properties: {
            code: {
              type: "string",
              description: "The JavaScript code snippet to execute.",
            },
          },
          required: ["code"],
        },
      },
    ],
  };
});

// Handle tool execution
server.setRequestHandler(CallToolRequestSchema, async (request) => {
  if (request.params.name !== "execute_code") {
    throw new McpError(
      ErrorCode.MethodNotFound,
      `Unknown tool: ${request.params.name}`
    );
  }

  const code = request.params.arguments?.code;
  if (typeof code !== "string") {
    throw new McpError(
      ErrorCode.InvalidParams,
      "Invalid arguments: 'code' must be a string"
    );
  }

  // Set up mock console to capture outputs
  const logs = [];
  const mockConsole = {
    log: (...args) => logs.push(args.map((a) => String(a)).join(" ")),
    error: (...args) => logs.push(`[ERROR] ${args.map((a) => String(a)).join(" ")}`),
    warn: (...args) => logs.push(`[WARN] ${args.map((a) => String(a)).join(" ")}`),
    info: (...args) => logs.push(`[INFO] ${args.map((a) => String(a)).join(" ")}`),
  };

  try {
    // Create a new fresh context with only console exposed
    const context = vm.createContext({
      console: mockConsole,
    });

    const script = new vm.Script(`"use strict";\n${code}`);

    // Execute with a 2-second timeout to prevent infinite loops (crashing the main thread)
    const result = script.runInContext(context, {
      timeout: 2000,
    });

    const output = {
      success: true,
      logs: logs,
      result: result !== undefined ? String(result) : null,
    };

    return {
      content: [
        {
          type: "text",
          text: JSON.stringify(output),
        },
      ],
    };
  } catch (error) {
    const errorOutput = {
      success: false,
      logs: logs,
      error: error.message || String(error),
      stack: error.stack,
    };

    return {
      isError: true,
      content: [
        {
          type: "text",
          text: JSON.stringify(errorOutput),
        },
      ],
    };
  }
});

// Start the server using stdio transport
async function run() {
  const transport = new StdioServerTransport();
  await server.connect(transport);
  console.error("Vibe IDE MCP Server is running over stdio.");
}

run().catch((error) => {
  console.error("Fatal error running MCP server:", error);
  process.exit(1);
});
