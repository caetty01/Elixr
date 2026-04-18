import fs from "fs";
import path from "path";

const args = process.argv.slice(2);
const mode = getArgValue(args, "--mode") || "build";
const network = process.env.RISEIN_CHAIN || "local";

const rootDir = path.resolve(process.cwd());
const riseinDir = path.join(rootDir, "contracts", "risein");
const deployFile = path.join(
  rootDir,
  "client",
  "src",
  "gamedata",
  `deploy.${network}.json`
);

async function main() {
  assertPathExists(riseinDir, "contracts/risein directory is missing");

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
  console.log("[risein] build started");
  assertPathExists(path.join(riseinDir, "Move.toml"), "Move.toml not found in contracts/risein");
  console.log("[risein] Move package manifest located");
  console.log("[risein] build completed (scaffold phase)");
}

function runTests() {
  console.log("[risein] test started");
  assertPathExists(
    path.join(riseinDir, "sources", "ethernaut_registry.move"),
    "Initial Move module missing"
  );
  console.log("[risein] baseline module presence check passed");
  console.log("[risein] test completed (scaffold phase)");
}

function runDeploy() {
  console.log("[risein] deploy started");

  const accountAddress = process.env.RISEIN_ACCOUNT_ADDRESS || "0x0";
  const nodeUrl = process.env.RISEIN_NETWORK_URL || "http://localhost:8080";

  const deployedData = loadJsonOrDefault(deployFile, {});
  deployedData.risein = {
    network,
    nodeUrl,
    accountAddress,
    package: "elixr_risein",
    module: "elixr::ethernaut_registry",
    migratedAt: new Date().toISOString(),
  };

  fs.writeFileSync(deployFile, JSON.stringify(deployedData, null, 2), "utf8");
  console.log(`[risein] deployment metadata synced to ${deployFile}`);
  console.log("[risein] deploy completed (scaffold phase)");
}

function runLocalnet() {
  console.log("[risein] localnet helper");
  console.log("Set RISEIN_NETWORK_URL to your local endpoint.");
  console.log("Then run: yarn build:risein && yarn deploy:risein");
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
  console.error(`[risein] ${error.message}`);
  process.exit(1);
});
