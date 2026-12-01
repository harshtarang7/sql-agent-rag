import {
  convertToModelMessages,
  createUIMessageStreamResponse,
  streamText,
  toUIMessageStream,
  UIMessage,
  tool,
  stepCountIs,
} from "ai";

import { z } from "zod";
import { ollama } from "ai-sdk-ollama";
import { Pool } from "pg";

export const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

export const maxDuration = 30;

export async function POST(req: Request) {
  try {
    const { messages }: { messages: UIMessage[] } =
      await req.json();

    const result = streamText({
      model: ollama("qwen2.5-coder:7b"),

      system: `
        You are an expert PostgreSQL SQL assistant.

        When the user asks a database question:
        1. Generate a valid PostgreSQL SELECT query.
        2. Call the db tool with that query.
        3. Explain the returned result.

        Only generate SELECT queries.
        Never generate INSERT, UPDATE, DELETE, DROP, ALTER or TRUNCATE.
      `,

      messages: await convertToModelMessages(messages),
      temperature: 0.2,
      stopWhen: stepCountIs(5),
      tools: {
        db: tool({
          description:
            "Execute a PostgreSQL SELECT query against the database.",

          inputSchema: z.object({
            query: z.string().describe("PostgreSQL SELECT query"),
          }),

          execute: async ({ query }) => {
          console.log("Generated SQL:", query);
            const client = await pool.connect();
            try {
              await client.query(
                "BEGIN TRANSACTION READ ONLY"
              );

              await client.query(
                "SET LOCAL statement_timeout = '10s'"
              );

              const queryResult = await client.query(query)

              await client.query('COMMIT')

              console.log('QUERY EXECUTED SUCCESSFULLY');

               return {
                success: true,
                rows: queryResult.rows,
                rowCount: queryResult.rowCount,
              };

            } catch (error) {
               await client.query("ROLLBACK");

              console.error("SQL Execution Error:", error);

              return {
                success: false,
                error:
                  error instanceof Error
                    ? error.message
                    : "Database query failed",
              };
            }
            finally{
              client.release()
            }
          },
        }),
      },
    });

    return createUIMessageStreamResponse({
      stream: toUIMessageStream({
        stream: result.stream,
      }),
    });

  } catch (error) {
    console.error("Chat API Error:", error);

    return Response.json(
      { error: "Failed to generate response" },
      { status: 500 }
    );
  }
}