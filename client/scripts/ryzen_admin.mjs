const args = process.argv.slice(2);
const action = getArgValue(args, "--action");

function main() {
  if (!action) {
    throw new Error("Missing --action. Expected one of: upgrade-core, supersede-level.");
  }

  if (action === "upgrade-core") {
    console.log("[ryzen-admin] core upgrade flow scaffolded for Ryzen Singularity.");
    console.log("[ryzen-admin] next step: wire transaction builder for package upgrade.");
    return;
  }

  if (action === "supersede-level") {
    console.log("[ryzen-admin] level supersede flow scaffolded for Ryzen Singularity.");
    console.log("[ryzen-admin] next step: bind level registry replacement entrypoint.");
    return;
  }

  throw new Error(`Unsupported action '${action}'.`);
}

function getArgValue(argv, key) {
  const keyIndex = argv.indexOf(key);
  if (keyIndex < 0 || keyIndex + 1 >= argv.length) {
    return null;
  }
  return argv[keyIndex + 1];
}

try {
  main();
} catch (error) {
  console.error(`[ryzen-admin] ${error.message}`);
  process.exit(1);
}
