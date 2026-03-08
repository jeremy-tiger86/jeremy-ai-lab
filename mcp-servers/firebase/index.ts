#!/usr/bin/env node
import { Server } from "@modelcontextprotocol/sdk/server/index.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import {
    CallToolRequestSchema,
    ListToolsRequestSchema,
} from "@modelcontextprotocol/sdk/types.js";
import admin from "firebase-admin";

// Initialize Firebase Admin SDK
// Ideally, credentials should be loaded from environment variables or a service account file
if (!admin.apps.length) {
    try {
        admin.initializeApp({
            credential: admin.credential.applicationDefault(), // Relies on GOOGLE_APPLICATION_CREDENTIALS env var
        });
    } catch (error) {
        console.error("Failed to initialize Firebase Admin:", error);
        process.exit(1);
    }
}

const db = admin.firestore();

const server = new Server(
    {
        name: "firebase-mcp-server",
        version: "0.1.0",
    },
    {
        capabilities: {
            tools: {},
        },
    }
);

server.setRequestHandler(ListToolsRequestSchema, async () => {
    return {
        tools: [
            {
                name: "firestore_read",
                description: "Read a document from Firestore",
                inputSchema: {
                    type: "object",
                    properties: {
                        collectionPath: {
                            type: "string",
                            description: "Path to the collection",
                        },
                        documentId: {
                            type: "string",
                            description: "ID of the document to read",
                        },
                    },
                    required: ["collectionPath", "documentId"],
                },
            },
            {
                name: "firestore_query",
                description: "Query documents in a Firestore collection",
                inputSchema: {
                    type: "object",
                    properties: {
                        collectionPath: {
                            type: "string",
                            description: "Path to the collection",
                        },
                        limit: {
                            type: "number",
                            description: "Maximum number of documents to return",
                        },
                    },
                    required: ["collectionPath"],
                },
            },
        ],
    };
});

server.setRequestHandler(CallToolRequestSchema, async (request) => {
    switch (request.params.name) {
        case "firestore_read": {
            const { collectionPath, documentId } = request.params.arguments as any;
            try {
                const docRef = db.collection(collectionPath).doc(documentId);
                const doc = await docRef.get();
                if (!doc.exists) {
                    return {
                        content: [
                            {
                                type: "text",
                                text: `Document ${documentId} not found in ${collectionPath}`,
                            },
                        ],
                        isError: true,
                    };
                }
                return {
                    content: [
                        {
                            type: "text",
                            text: JSON.stringify(doc.data(), null, 2),
                        },
                    ],
                };
            } catch (error: any) {
                return {
                    content: [
                        {
                            type: "text",
                            text: `Error reading document: ${error.message}`,
                        },
                    ],
                    isError: true,
                };
            }
        }
        case "firestore_query": {
            const { collectionPath, limit = 10 } = request.params.arguments as any;
            try {
                const snapshot = await db.collection(collectionPath).limit(limit).get();
                if (snapshot.empty) {
                    return {
                        content: [{ type: "text", text: "[]" }]
                    };
                }
                const data = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
                return {
                    content: [
                        {
                            type: "text",
                            text: JSON.stringify(data, null, 2),
                        },
                    ],
                };
            } catch (error: any) {
                return {
                    content: [
                        {
                            type: "text",
                            text: `Error querying collection: ${error.message}`,
                        },
                    ],
                    isError: true,
                };
            }
        }
        default:
            throw new Error("Unknown tool");
    }
});

async function main() {
    const transport = new StdioServerTransport();
    await server.connect(transport);
}

main().catch((error) => {
    console.error("Server error:", error);
    process.exit(1);
});
