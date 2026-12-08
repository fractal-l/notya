import { rm } from "node:fs/promises";
import path from "node:path";

const ARCHIVE_NAME = "deploy.tar.gz";

function getRequiredEnv(name: string): string {
  const value = process.env[name];
  if (!value) {
    throw new Error(`Missing required environment variable: ${name}`);
  }
  return value;
}

async function createArchive(cwd: string, archiveName: string): Promise<void> {
  const processHandle = Bun.spawn(
    [
      "tar",
      "-czf",
      archiveName,
      "--exclude=.git",
      "--exclude=.github",
      "--exclude=.env",
      "--exclude=.env.*",
      "--exclude=node_modules",
      "--exclude=.devenv",
      "--exclude=data",
      `--exclude=${archiveName}`,
      ".",
    ],
    {
      cwd,
      stdout: "pipe",
      stderr: "pipe",
    },
  );

  const [stdout, stderr, exitCode] = await Promise.all([
    new Response(processHandle.stdout).text(),
    new Response(processHandle.stderr).text(),
    processHandle.exited,
  ]);

  if (exitCode !== 0) {
    throw new Error(`Failed to create deployment archive (${exitCode}): ${stderr || stdout}`);
  }
}

function withUploadDirectory(uploadUrl: string): string {
  if (/[?&]directory=/.test(uploadUrl)) {
    return uploadUrl;
  }

  return `${uploadUrl}${uploadUrl.includes("?") ? "&" : "?"}directory=%2F`;
}

async function requestJson(url: string, init: RequestInit): Promise<Record<string, unknown>> {
  const response = await fetch(url, init);
  const text = await response.text();

  if (!response.ok) {
    throw new Error(`Pterodactyl request failed (${url} ${response.status} ${response.statusText}): ${text}`);
  }

  if (!text) {
    return {};
  }

  try {
    return JSON.parse(text) as Record<string, unknown>;
  } catch {
    return {};
  }
}

export async function deploy(): Promise<void> {
  const baseUrl = getRequiredEnv("PTERO_URL").replace(/\/+$/, "");
  const apiKey = getRequiredEnv("PTERO_API_KEY");
  const serverId = getRequiredEnv("PTERO_SERVER_ID");

  const api = `${baseUrl}/api/client/servers/${serverId}`;
  const authHeaders = {
    Authorization: `Bearer ${apiKey}`,
    Accept: "application/vnd.pterodactyl.v1+json",
  };

  const cwd = process.cwd();
  const archivePath = path.join(cwd, ARCHIVE_NAME);

  try {
    await rm(archivePath, { force: true });
    await createArchive(cwd, ARCHIVE_NAME);

    const uploadResponse = await requestJson(`${api}/files/upload`, {
      headers: authHeaders,
    });

    const uploadUrl =
      (uploadResponse.attributes as Record<string, unknown> | undefined)?.url ??
      ((uploadResponse.data as Record<string, unknown> | undefined)?.attributes as Record<string, unknown> | undefined)?.url;

    if (typeof uploadUrl !== "string" || uploadUrl.length === 0) {
      throw new Error("Pterodactyl did not return an upload URL");
    }

    const archiveFile = Bun.file(archivePath);
    const formData = new FormData();
    formData.append("files", archiveFile, ARCHIVE_NAME);

    const uploadResult = await fetch(withUploadDirectory(uploadUrl), {
      method: "POST",
      headers: { Accept: authHeaders.Accept },
      body: formData,
    });

    if (!uploadResult.ok) {
      const text = await uploadResult.text();
      throw new Error(`Failed to upload deployment archive (${uploadResult.status} ${uploadResult.statusText}): ${text}`);
    }

    await requestJson(`${api}/files/decompress`, {
      method: "POST",
      headers: {
        ...authHeaders,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ root: "/", file: ARCHIVE_NAME }),
    });

    await requestJson(`${api}/files/delete`, {
      method: "POST",
      headers: {
        ...authHeaders,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ root: "/", files: [ARCHIVE_NAME] }),
    });

    const resources = await requestJson(`${api}/resources`, {
      headers: authHeaders,
    });

    const currentState =
      (resources.attributes as Record<string, unknown> | undefined)?.current_state ??
      ((resources.data as Record<string, unknown> | undefined)?.attributes as Record<string, unknown> | undefined)?.current_state;

    await requestJson(`${api}/power`, {
      method: "POST",
      headers: {
        ...authHeaders,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ signal: "restart" }),
    });

    console.log("Deployment completed successfully");
  } finally {
    await rm(archivePath, { force: true }).catch(() => undefined);
  }
}

if (import.meta.main) {
  deploy().catch((error: unknown) => {
    console.error(error instanceof Error ? error.message : String(error));
    process.exit(1);
  });
}
