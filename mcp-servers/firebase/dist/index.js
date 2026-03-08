#!/usr/bin/env node
"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const index_js_1 = require("@modelcontextprotocol/sdk/server/index.js");
const stdio_js_1 = require("@modelcontextprotocol/sdk/server/stdio.js");
const types_js_1 = require("@modelcontextprotocol/sdk/types.js");
const firebase_admin_1 = __importDefault(require("firebase-admin"));
// Initialize Firebase Admin SDK
// Ideally, credentials should be loaded from environment variables or a service account file
if (!firebase_admin_1.default.apps.length) {
    try {
        firebase_admin_1.default.initializeApp({
            credential: firebase_admin_1.default.credential.applicationDefault(), // Relies on GOOGLE_APPLICATION_CREDENTIALS env var
        });
    }
    catch (error) {
        console.error("Failed to initialize Firebase Admin:", error);
        process.exit(1);
    }
}
const db = firebase_admin_1.default.firestore();
const server = new index_js_1.Server({
    name: "firebase-mcp-server",
    version: "0.1.0",
}, {
    capabilities: {
        tools: {},
    },
});
server.setRequestHandler(types_js_1.ListToolsRequestSchema, async () => {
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
server.setRequestHandler(types_js_1.CallToolRequestSchema, async (request) => {
    switch (request.params.name) {
        case "firestore_read": {
            const { collectionPath, documentId } = request.params.arguments;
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
            }
            catch (error) {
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
            const { collectionPath, limit = 10 } = request.params.arguments;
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
            }
            catch (error) {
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
    const transport = new stdio_js_1.StdioServerTransport();
    await server.connect(transport);
}
main().catch((error) => {
    console.error("Server error:", error);
    process.exit(1);
});
