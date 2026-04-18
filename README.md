# Elixr

Elixr is the Ryzen Singularity migration of the original Ethernaut-style smart contract wargame.

The goal of this repository is to port contract logic, deployment flows, and challenge mechanics from the historical Solidity/EVM implementation to the Ryzen Singularity stack while preserving level intent and gameplay flow.

## Migration Status

This repository is currently in migration mode.

- Existing Solidity-era assets are being replaced with Ryzen Singularity-native equivalents.
- Build, deployment, and test workflows are being moved from EVM tooling to Ryzen Singularity tooling.
- Frontend and scripting integration are being updated to consume the new contract interfaces.

## Project Goals

- Preserve challenge semantics while adapting to Ryzen Singularity execution and security models.
- Remove legacy Solidity and Foundry assumptions from the long-term code path.
- Keep project structure organized so each level can be iterated and validated independently.

## Local Development

During migration, commands and setup may evolve.

1. Install dependencies:

   ```bash
   yarn install
   ```

2. Run frontend locally:

   ```bash
   yarn start:ethernaut
   ```

3. Track migration changes and contract porting inside the `contracts` and `client/scripts` directories.

## Contributing

Contributions are welcome, especially around contract migration correctness, tooling updates, and test coverage.

Please follow the [Contributor's Guide](./CONTRIBUTING.md).
