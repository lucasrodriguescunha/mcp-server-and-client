import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import z from "zod";
import fs from "fs/promises";

const server = new McpServer(
    {
        name: "Learning about MCP",
        version: "1.0.0",
    },
    {
        capabilities: {
            resources: {},
            tools: {},
            prompts: {},
        },
    }
);

/**
 * Tools: Ações com efeito colateral (criar, deletar, atualizar)
 * Resources: Ler/expor dados (listar usuários, buscar por ID)
 * Prompts: Templates de mensagem para o LLM
 */
server.tool("create-user", "Create a new user in the database.", {
    name: z.string(),
    email: z.string(),
    address: z.string(),
    phone: z.string(),
}, {
    title: "Create User",
    readOnlyHint: false,
    destructiveHint: false,
    idempotentHint: false,
    openWorldHint: true,
}, async (params) => {
    try {
        const id = await createUser(params);
        return {
            content: [
                {
                    type: "text",
                    text: `User ${id} created successfully.`,
                },
            ],
        };
    } catch {
        return {
            content: [
                {
                    type: "text",
                    text: "Failed to save user.",
                },
            ],
        };
    }
});

async function createUser(user: {
    name: string,
    email: string,
    address: string,
    phone: string,
}) {
    const users = await import("./data/users.json", {
        with: {
            type: "json",
        },
    }).then(module => module.default);

    const id = users.length + 1;

    users.push({ id, ...user });

    await fs.writeFile(
        "./src/data/users.json",
        JSON.stringify(users, null, 2)
    );

    return id;
}

server.resource("list-users", "users://list", { mimeType: "application/json" }, async () => {
    const users = await fs.readFile("./src/data/users.json", "utf-8");
    return {
        contents: [
            {
                uri: "users://list",
                mimeType: "application/json",
                text: users,
            },
        ],
    };
});

async function main() {
    const transpost = new StdioServerTransport();
    await server.connect(transpost);
}

main();