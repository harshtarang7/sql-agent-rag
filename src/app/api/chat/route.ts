import { convertToModelMessages, createUIMessageStreamResponse, streamText, toUIMessageStream, UIMessage } from 'ai'
import {ollama} from 'ai-sdk-ollama'

export const maxDuration = 30;

export async function POST(req:Request) {
    try {
        const {messages}:{messages:UIMessage[]}= await req.json();

        const result = streamText({
            model:ollama("qwen2.5-coder:7b"),
            messages:await convertToModelMessages(messages),
            temperature:0.7
        });

        return createUIMessageStreamResponse({
            stream:toUIMessageStream({
                stream:result.stream,
            }),
        });
    } catch (error) {
        console.error("chat API error",error);

        return Response.json(
            {error:"failed to generate response"},
            {status:500}
        )
    }
}