import fs from "fs";
import path from "path";

const args = process.argv.slice(2);
const mode = getArgValue(args, "--mode") || "build";
const network = process.env.RYZEN_SINGULARITY_NETWORK || "local";

const rootDir = path.resolve(process.cwd());
const ryzenDir = path.join(rootDir, "contracts", "ryzen");
const deployFile = path.join(
  rootDir,
  "client",
  "src",
  "gamedata",
  `deploy.${network}.json`
);

async function main() {
  assertPathExists(ryzenDir, "contracts/ryzen directory is missing");

  if (mode === "build") {
    runBuild();
    return;
  }

  if (mode === "test") {
    runTests();
    return;
  }

  if (mode === "deploy") {
    runDeploy();
    return;
  }

  if (mode === "localnet") {
    runLocalnet();
    return;
  }

  throw new Error(`Unsupported mode '${mode}'. Expected one of: build, test, deploy, localnet.`);
}

function runBuild() {
  console.log("[ryzen] build started");
  assertPathExists(path.join(ryzenDir, "Move.toml"), "Move.toml not found in contracts/ryzen");
  console.log("[ryzen] Move package manifest located");
  console.log("[ryzen] build completed (scaffold phase)");
}

function runTests() {
  console.log("[ryzen] test started");
  assertPathExists(
    path.join(ryzenDir, "sources", "ethernaut_registry.move"),
    "Initial Move module missing"
  );
  console.log("[ryzen] baseline module presence check passed");
  console.log("[ryzen] test completed (scaffold phase)");
}

function runDeploy() {
  console.log("[ryzen] deploy started");

  const accountAddress = process.env.RYZEN_SINGULARITY_ACCOUNT_ADDRESS || "0x0";
  const nodeUrl = process.env.RYZEN_SINGULARITY_NODE_URL || "http://localhost:8080";

  const deployedData = loadJsonOrDefault(deployFile, {});
  deployedData.ryzen = {
    network,
    nodeUrl,
    accountAddress,
    package: "elixr_ryzen",
    module: "elixr::ethernaut_registry",
    migratedAt: new Date().toISOString(),
  };

  fs.writeFileSync(deployFile, JSON.stringify(deployedData, null, 2), "utf8");
  console.log(`[ryzen] deployment metadata synced to ${deployFile}`);
  console.log("[ryzen] deploy completed (scaffold phase)");
}

function runLocalnet() {
  console.log("[ryzen] localnet helper");
  console.log("Set RYZEN_SINGULARITY_NODE_URL to your local endpoint.");
  console.log("Then run: yarn build:ryzen && yarn deploy:ryzen");
}

function assertPathExists(targetPath, errorMessage) {
  if (!fs.existsSync(targetPath)) {
    throw new Error(errorMessage);
  }
}

function loadJsonOrDefault(filePath, fallbackValue) {
  if (!fs.existsSync(filePath)) {
    return fallbackValue;
  }

  try {
    return JSON.parse(fs.readFileSync(filePath, "utf8"));
  } catch {
    return fallbackValue;
  }
}

function getArgValue(argv, key) {
  const keyIndex = argv.indexOf(key);
  if (keyIndex < 0 || keyIndex + 1 >= argv.length) {
    return null;
  }
  return argv[keyIndex + 1];
}

main().catch((error) => {
  console.error(`[ryzen] ${error.message}`);
  process.exit(1);
});
