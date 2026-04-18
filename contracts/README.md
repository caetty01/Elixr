## Ryzen Singularity Contracts

This directory now tracks the Ryzen Singularity migration path for Elixr contracts.

## Structure

- `ryzen/Move.toml`: Move package manifest for Ryzen Singularity modules.
- `ryzen/sources`: Ryzen Singularity module sources.
- `src`: Legacy Solidity sources retained temporarily while migration is in progress.

## Usage

Use root-level scripts for migration-safe workflows:

```shell
yarn build:ryzen
yarn test:ryzen
yarn deploy:ryzen
```

For local Ryzen Singularity network setup:

```shell
yarn network
```

## Notes

- Legacy EVM commands are still available via `yarn evm:*` scripts only for migration comparison.
- New development should target `contracts/ryzen` first.
